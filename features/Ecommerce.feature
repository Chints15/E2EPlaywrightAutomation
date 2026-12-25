Feature: Ecommerce validations
    @Regression
  Scenario: Placing order
    Given a login to ecommerce application with "anshika@gmail.com" and "Iamking@000"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in the Cart
    When Enter valid details and Place the Order
    Then Verify order is present in OrderHistory Page


  @Validation
  Scenario Outline: Placing order
    Given a login to ecommerce2 application with "<username>" and "<password>"
    Then Verify error message is displayed

    Examples:
    | username          |   password  |
    | anshika@gmail.com |  Iamking@000|
    | hello@gmail.com   |  Iamking@000|