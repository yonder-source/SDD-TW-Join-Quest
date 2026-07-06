import { Given, When, Then, Before } from '@cucumber/cucumber';
import { OrderService } from '../../src/OrderService.js';
import assert from 'assert';

let orderService;

Before(function() {
  orderService = new OrderService();
});

// Given Steps
Given('no promotions are applied', function() {
  orderService.noPromotions();
});

Given('the threshold discount promotion is configured:', function(dataTable) {
  const rows = dataTable.hashes();
  rows.forEach(row => {
    orderService.setThresholdDiscount(
      parseInt(row.threshold),
      parseInt(row.discount)
    );
  });
});

Given('the buy one get one promotion for cosmetics is active', function() {
  orderService.activateBuyOneGetOneCosmetics();
});

Given('the Double-11 promotion is active', function() {
  orderService.activateDouble11Promotion();
});

// When Steps
When('a customer places an order with:', function(dataTable) {
  const rows = dataTable.hashes();
  rows.forEach(row => {
    orderService.addOrderItem(
      row.productName,
      row.category || null,
      parseInt(row.quantity),
      parseInt(row.unitPrice)
    );
  });
});

// Then Steps
Then('the order summary should be:', function(dataTable) {
  const rows = dataTable.hashes();
  const summary = orderService.getOrderSummary();
  
  rows.forEach(row => {
    if (row.totalAmount !== undefined) {
      assert.strictEqual(
        summary.totalAmount,
        parseInt(row.totalAmount),
        `Expected total amount ${row.totalAmount}, got ${summary.totalAmount}`
      );
    }
    if (row.originalAmount !== undefined) {
      assert.strictEqual(
        summary.originalAmount,
        parseInt(row.originalAmount),
        `Expected original amount ${row.originalAmount}, got ${summary.originalAmount}`
      );
    }
    if (row.discount !== undefined) {
      assert.strictEqual(
        summary.discount,
        parseInt(row.discount),
        `Expected discount ${row.discount}, got ${summary.discount}`
      );
    }
  });
});

Then('the customer should receive:', function(dataTable) {
  const rows = dataTable.hashes();
  const customerItems = orderService.getCustomerItems();
  
  rows.forEach(row => {
    const item = customerItems.find(item => item.productName === row.productName);
    assert(item, `Product ${row.productName} not found in customer items`);
    assert.strictEqual(
      item.quantity,
      parseInt(row.quantity),
      `Expected quantity ${row.quantity} for ${row.productName}, got ${item.quantity}`
    );
  });
});
