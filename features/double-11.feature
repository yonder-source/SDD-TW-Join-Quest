@double_11
Feature: Double-11 Promotion - Buy 10 Same Products Get 20% Discount
  As a shopper
  I want to enjoy the Double-11 promotion where every 10 pieces of the same product get 20% discount
  So that I can save money on bulk purchases of the same item

  Scenario: Buy 12 pieces of the same product
    Given the Double-11 promotion is active
    When a customer places an order with:
      | productName | category | quantity | unitPrice |
      | 襪子          | apparel  | 12       | 100       |
    Then the order summary should be:
      | totalAmount |
      | 1000        |
    And the customer should receive:
      | productName | quantity |
      | 襪子          | 12       |

  Scenario: Buy 27 pieces of the same product
    Given the Double-11 promotion is active
    When a customer places an order with:
      | productName | category | quantity | unitPrice |
      | 襪子          | apparel  | 27       | 100       |
    Then the order summary should be:
      | totalAmount |
      | 2300        |
    And the customer should receive:
      | productName | quantity |
      | 襪子          | 27       |

  Scenario: Buy 10 pieces of different products
    Given the Double-11 promotion is active
    When a customer places an order with:
      | productName | category | quantity | unitPrice |
      | 商品A         | apparel  | 1        | 100       |
      | 商品B         | apparel  | 1        | 100       |
      | 商品C         | apparel  | 1        | 100       |
      | 商品D         | apparel  | 1        | 100       |
      | 商品E         | apparel  | 1        | 100       |
      | 商品F         | apparel  | 1        | 100       |
      | 商品G         | apparel  | 1        | 100       |
      | 商品H         | apparel  | 1        | 100       |
      | 商品I         | apparel  | 1        | 100       |
      | 商品J         | apparel  | 1        | 100       |
    Then the order summary should be:
      | totalAmount |
      | 1000        |
    And the customer should receive:
      | productName | quantity |
      | 商品A         | 1        |
      | 商品B         | 1        |
      | 商品C         | 1        |
      | 商品D         | 1        |
      | 商品E         | 1        |
      | 商品F         | 1        |
      | 商品G         | 1        |
      | 商品H         | 1        |
      | 商品I         | 1        |
      | 商品J         | 1        |
