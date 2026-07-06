/**
 * OrderService - 處理訂單和促銷邏輯
 */
export class OrderService {
  constructor() {
    this.promotions = [];
    this.orderItems = [];
    this.thresholdDiscount = null;
    this.buyOneGetOneCosmeticsActive = false;
  }

  /**
   * 設置無促銷
   */
  noPromotions() {
    this.promotions = [];
    this.thresholdDiscount = null;
    this.buyOneGetOneCosmeticsActive = false;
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
   * 計算訂單原始金額（不含折扣）
   * @returns {number} 訂單原始金額
   */
  calculateOriginalAmount() {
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
    let discount = 0;
    
    if (this.thresholdDiscount) {
      const originalAmount = this.calculateOriginalAmount();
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
    const originalAmount = this.calculateOriginalAmount();
    const discount = this.calculateDiscount();
    return originalAmount - discount;
  }

  /**
   * 獲取訂單摘要
   * @returns {Object} 訂單摘要
   */
  getOrderSummary() {
    const originalAmount = this.calculateOriginalAmount();
    const discount = this.calculateDiscount();
    
    return {
      totalAmount: originalAmount - discount,
      discount: discount,
      originalAmount: originalAmount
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
