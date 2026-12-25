Feature: Ecommerce validations
  @Validation
  Scenario Outline: Placing order
    Given a login to ecommerce2 application with "<username>" and "<password>"
    Then Verify error message is displayed

    Examples:
    | username          |   password  |
    | anshika@gmail.com |  Iamking@000|
    | hello@gmail.com   |  Iamking@000|