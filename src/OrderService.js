/**
 * OrderService - 處理訂單和促銷邏輯
 */
export class OrderService {
  constructor() {
    this.promotions = [];
    this.orderItems = [];
    this.thresholdDiscount = null;
    this.buyOneGetOneCosmeticsActive = false;
    this.double11Active = false;
  }

  /**
   * 設置無促銷
   */
  noPromotions() {
    this.promotions = [];
    this.thresholdDiscount = null;
    this.buyOneGetOneCosmeticsActive = false;
    this.double11Active = false;
  }

  /**
   * 設置閾值折扣促銷
   * @param {number} threshold - 折扣閾值
   * @param {number} discount - 折扣金額
   */
  setThresholdDiscount(threshold, discount) {
    this.thresholdDiscount = {
      threshold,
      discount
    };
  }

  /**
   * 激活化妝品買一送一促銷
   */
  activateBuyOneGetOneCosmetics() {
    this.buyOneGetOneCosmeticsActive = true;
  }

  /**
   * 激活雙十一促銷 - 同一種商品每買 10 件享 20% 折扣
   */
  activateDouble11Promotion() {
    this.double11Active = true;
  }

  /**
   * 添加訂單商品
   * @param {string} productName - 產品名稱
   * @param {string} category - 商品分類
   * @param {number} quantity - 數量
   * @param {number} unitPrice - 單價
   */
  addOrderItem(productName, category = null, quantity, unitPrice) {
    this.orderItems.push({
      productName,
      category,
      quantity,
      unitPrice
    });
  }

  /**
   * 計算訂單原始金額（不含任何折扣）
   * @returns {number} 訂單原始金額
   */
  calculateRawOriginalAmount() {
    let subtotal = 0;
    for (const item of this.orderItems) {
      subtotal += item.quantity * item.unitPrice;
    }
    return subtotal;
  }

  /**
   * 計算雙十一促銷金額
   * 規則：同一種商品每買 10 件，則該 10 件享 20% 折扣（支付 80%）
   * @returns {number} 應用雙十一折扣後的訂單金額
   */
  calculateDouble11Amount() {
    let total = 0;
    
    // 按商品名稱分組
    const productMap = new Map();
    for (const item of this.orderItems) {
      if (!productMap.has(item.productName)) {
        productMap.set(item.productName, []);
      }
      productMap.get(item.productName).push(item);
    }
    
    // 計算每種商品的價格
    for (const [productName, items] of productMap) {
      // 由於同一種商品應該只有一個 unitPrice，取第一個項目的 unitPrice
      const unitPrice = items[0].unitPrice;
      
      // 計算該商品的總數量
      let totalQuantity = 0;
      for (const item of items) {
        totalQuantity += item.quantity;
      }
      
      // 計算該商品的價格
      // 邏輯：每 10 件享 20% 折扣（支付 80%），剩餘件數按原價
      let productPrice = 0;
      let remainingQuantity = totalQuantity;
      
      while (remainingQuantity > 0) {
        if (remainingQuantity >= 10) {
          // 前 10 件享折扣
          productPrice += 10 * unitPrice * 0.8;
          remainingQuantity -= 10;
        } else {
          // 剩餘件數按原價
          productPrice += remainingQuantity * unitPrice;
          remainingQuantity = 0;
        }
      }
      
      total += productPrice;
    }
    
    return total;
  }

  /**
   * 計算訂單原始金額（不含任何折扣）
   * @returns {number} 訂單原始金額
   */
  calculateRawOriginalAmount() {
    let subtotal = 0;
    for (const item of this.orderItems) {
      subtotal += item.quantity * item.unitPrice;
    }
    return subtotal;
  }

  /**
   * 計算應用折扣
   * @returns {number} 應用的折扣金額
   */
  calculateDiscount() {
    if (this.double11Active) {
      // 雙十一折扣 = 原始金額 - 雙十一應用後金額
      const rawOriginal = this.calculateRawOriginalAmount();
      const discountedAmount = this.calculateDouble11Amount();
      return rawOriginal - discountedAmount;
    }
    
    let discount = 0;
    if (this.thresholdDiscount) {
      const originalAmount = this.calculateRawOriginalAmount();
      if (originalAmount >= this.thresholdDiscount.threshold) {
        discount = this.thresholdDiscount.discount;
      }
    }
    
    return discount;
  }

  /**
   * 計算訂單最終金額
   * @returns {number} 訂單最終金額
   */
  calculateTotal() {
    if (this.double11Active) {
      return this.calculateDouble11Amount();
    }
    
    const rawOriginal = this.calculateRawOriginalAmount();
    const discount = this.calculateDiscount();
    return rawOriginal - discount;
  }

  /**
   * 獲取訂單摘要
   * @returns {Object} 訂單摘要
   */
  getOrderSummary() {
    const rawOriginalAmount = this.calculateRawOriginalAmount();
    
    if (this.double11Active) {
      const discountedAmount = this.calculateDouble11Amount();
      const discount = rawOriginalAmount - discountedAmount;
      
      return {
        totalAmount: discountedAmount,
        discount: discount,
        originalAmount: rawOriginalAmount
      };
    }
    
    const discount = this.calculateDiscount();
    
    return {
      totalAmount: rawOriginalAmount - discount,
      discount: discount,
      originalAmount: rawOriginalAmount
    };
  }

  /**
   * 獲取客戶應收到的商品
   * @returns {Array} 商品列表
   */
  getCustomerItems() {
    return this.orderItems.map(item => {
      let quantity = item.quantity;
      
      // 應用買一送一促銷（化妝品類別）
      // 邏輯：購買 N 件化妝品應收 N + ceil(N/2) 件
      if (this.buyOneGetOneCosmeticsActive && item.category === 'cosmetics') {
        const giftQuantity = Math.ceil(item.quantity / 2);
        quantity = item.quantity + giftQuantity;
      }
      
      return {
        productName: item.productName,
        quantity: quantity
      };
    });
  }
}
