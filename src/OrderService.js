/**
 * OrderService - 處理訂單和促銷邏輯
 */
export class OrderService {
  constructor() {
    this.promotions = [];
    this.orderItems = [];
    this.orderTotal = 0;
  }

  /**
   * 設置無促銷
   */
  noPromotions() {
    this.promotions = [];
  }

  /**
   * 設置閾值折扣促銷
   * @param {number} threshold - 折扣閾值
   * @param {number} discount - 折扣金額
   */
  setThresholdDiscount(threshold, discount) {
    // Implementation to be done
  }

  /**
   * 激活化妝品買一送一促銷
   */
  activateBuyOneGetOneCosmetics() {
    // Implementation to be done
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
   * 計算訂單總額
   * @returns {number} 訂單總額
   */
  calculateTotal() {
    let subtotal = 0;
    for (const item of this.orderItems) {
      subtotal += item.quantity * item.unitPrice;
    }
    return subtotal;
  }

  /**
   * 獲取訂單摘要
   * @returns {Object} 訂單摘要
   */
  getOrderSummary() {
    const originalAmount = this.calculateTotal();
    let discount = 0;
    
    // 計算折扣（暫時沒有實現）
    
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
    // 暫時返回訂單項目本身（沒有買一送一促銷的邏輯）
    return this.orderItems.map(item => ({
      productName: item.productName,
      quantity: item.quantity
    }));
  }
}
