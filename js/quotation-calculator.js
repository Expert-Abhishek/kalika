/**
 * Kalika Industries - B2B Quotation Calculator & RFQ Engine
 * Faridabad, Haryana
 */

class QuotationCalculator {
  constructor() {
    this.selectedProductId = PRODUCTS_DATA[0].id;
    this.quantity = PRODUCTS_DATA[0].moq || 10;
    this.oemBranding = false;
    this.selectedRegion = "delhi-ncr";
    this.customSpecs = "";
  }

  // Get current active product
  getProduct() {
    return PRODUCTS_DATA.find(p => p.id === this.selectedProductId) || PRODUCTS_DATA[0];
  }

  // Calculate volume discount percentage based on order quantity
  getVolumeDiscountPercent(qty, moq) {
    if (qty >= 100) return 12;
    if (qty >= 50) return 8;
    if (qty >= 25) return 5;
    return 0; // base bulk rate
  }

  // Calculate comprehensive quotation
  calculate() {
    const product = this.getProduct();
    const baseBulkUnitPrice = product.bulkPrice;
    const mrpUnitPrice = product.mrp;
    const discountPct = this.getVolumeDiscountPercent(this.quantity, product.moq);
    
    // Net unit price after volume tier
    const unitPriceDiscount = Math.round(baseBulkUnitPrice * (discountPct / 100));
    const effectiveUnitPrice = baseBulkUnitPrice - unitPriceDiscount;
    
    // OEM surcharge if applicable (< 50 units = ₹120/unit, >= 50 units = Free complimentary)
    const oemCostPerUnit = this.oemBranding ? (this.quantity >= 50 ? 0 : 95) : 0;
    const finalUnitPrice = effectiveUnitPrice + oemCostPerUnit;

    const totalMrp = mrpUnitPrice * this.quantity;
    const totalExFactory = finalUnitPrice * this.quantity;
    const totalSavings = totalMrp - totalExFactory;
    const savingsPercent = Math.round((totalSavings / totalMrp) * 100);

    const gstAmount = Math.round(totalExFactory * 0.18);
    const estimatedGrandTotal = totalExFactory + gstAmount;

    // Freight estimate based on region
    const freightPerKg = {
      "delhi-ncr": 4,
      "north-india": 8,
      "west-india": 12,
      "south-india": 16,
      "east-india": 15,
      "pan-india-express": 18
    }[this.selectedRegion] || 8;

    return {
      product,
      quantity: this.quantity,
      mrpUnitPrice,
      baseBulkUnitPrice,
      discountPct,
      effectiveUnitPrice,
      oemBranding: this.oemBranding,
      oemCostPerUnit,
      finalUnitPrice,
      totalMrp,
      totalExFactory,
      totalSavings,
      savingsPercent,
      gstAmount,
      estimatedGrandTotal,
      freightPerKg,
      regionName: this.getRegionName(this.selectedRegion)
    };
  }

  getRegionName(code) {
    const map = {
      "delhi-ncr": "Delhi NCR / Haryana (Same-Day / Next-Day)",
      "north-india": "North India (Punjab, UP, Rajasthan, HP)",
      "west-india": "West India (Maharashtra, Gujarat, MP)",
      "south-india": "South India (Karnataka, TN, Telangana, Kerala)",
      "east-india": "East & North-East India",
      "pan-india-express": "Pan-India Direct Express Freight"
    };
    return map[code] || "Pan-India Dispatch";
  }

  // Generate WhatsApp formatted RFQ message
  generateWhatsAppMessage(buyerName = "", buyerPhone = "", destination = "") {
    const calc = this.calculate();
    const p = calc.product;

    let msg = `*KALIKA INDUSTRIES - B2B BULK PRICE INQUIRY*\n`;
    msg += `----------------------------------------\n`;
    if (buyerName) msg += `*Buyer Name:* ${buyerName}\n`;
    if (buyerPhone) msg += `*Contact:* ${buyerPhone}\n`;
    msg += `*Product:* ${p.name}\n`;
    msg += `*HSN Code:* ${p.hsnCode} (GST 18%)\n`;
    msg += `*Order Quantity:* ${calc.quantity} Units (MOQ: ${p.moq})\n`;
    msg += `*Estimated Unit Rate:* ₹${calc.finalUnitPrice.toLocaleString('en-IN')}/unit + GST\n`;
    msg += `*Total Ex-Factory Value:* ₹${calc.totalExFactory.toLocaleString('en-IN')}\n`;
    msg += `*Volume Discount Applied:* ${calc.discountPct}% Extra Tier Discount\n`;
    msg += `*OEM / Custom Branding:* ${calc.oemBranding ? (calc.quantity >= 50 ? 'Required (Eligible for Free Branding)' : 'Required (+₹95/unit setup)') : 'Standard Kalika Brand'}\n`;
    msg += `*Dispatch Destination:* ${calc.regionName} ${destination ? `(${destination})` : ''}\n`;
    msg += `----------------------------------------\n`;
    msg += `*Factory Address:* Industrial Area, Faridabad, Haryana\n`;
    msg += `_Please send official Proforma Invoice & Dispatch Schedule._`;

    return encodeURIComponent(msg);
  }
}

// Global instance
window.b2bCalculator = new QuotationCalculator();
