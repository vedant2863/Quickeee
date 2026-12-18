# Spec Delta

## Purpose

Guides the user through confirming a delivery address and selecting a payment method, then simulates payment processing and transitions to order confirmation.

## ADDED Requirements

### Requirement: Display checkout page
The checkout page SHALL show the headline "ALMOST YOURS.", a delivery address section, a payment method selector, an order summary, and a Pay button that displays the exact payable amount.

#### Scenario: Checkout page renders with order summary
- **WHEN** the user navigates to the checkout page with items in the cart
- **THEN** the page shows the address section, payment options, and a summary with subtotal, discount, delivery, and total

#### Scenario: Empty cart redirects away from checkout
- **WHEN** the user navigates directly to the checkout URL with an empty cart
- **THEN** the user is redirected to the product listing page

### Requirement: Display and manage delivery address
The checkout page SHALL show a mocked pre-filled saved address. The user SHALL be able to edit the saved address or add a new one (both mocked — no real persistence). All address fields are required: full name, phone number, email, street address, city, state, PIN code.

#### Scenario: Saved address shown on page load
- **WHEN** the user arrives at the checkout page
- **THEN** a pre-filled mocked address is displayed for confirmation

#### Scenario: User edits the saved address
- **WHEN** the user clicks "Change" or "Edit"
- **THEN** the address fields become editable and the user can update them

#### Scenario: User adds a new address
- **WHEN** the user clicks "Add new address"
- **THEN** a blank address form is shown for the user to fill in

### Requirement: Validate delivery address fields
All seven address fields SHALL be validated. Phone MUST be a valid 10-digit Indian mobile number. Email MUST be a valid format. All fields are mandatory.

#### Scenario: Valid address submitted
- **WHEN** all address fields contain valid values
- **THEN** no field-level validation errors are shown

#### Scenario: Missing required field
- **WHEN** the user submits the form with a required field empty
- **THEN** an inline error message is shown for that field

#### Scenario: Invalid phone number
- **WHEN** the user enters a phone number that is not 10 digits
- **THEN** an inline error message indicates the phone number is invalid

#### Scenario: Invalid email format
- **WHEN** the user enters an email without a valid format
- **THEN** an inline error message indicates the email is invalid

### Requirement: UPI payment method
When UPI is selected, the user SHALL see app-option buttons for Google Pay, PhonePe, and Paytm, plus a UPI ID input field for manual entry. At least one must be provided before the Pay button is enabled.

#### Scenario: UPI app option selected
- **WHEN** the user taps a UPI app button (e.g. Google Pay)
- **THEN** that app is selected as the UPI method and the Pay button becomes valid if address is also valid

#### Scenario: UPI ID entered manually
- **WHEN** the user types a UPI ID in the input field
- **THEN** the app option selection is cleared and the UPI ID is used instead

#### Scenario: UPI ID format validated
- **WHEN** the user enters a UPI ID without a valid format (must contain @)
- **THEN** an inline error message indicates the format is invalid

### Requirement: Card payment method
When Credit/Debit Card is selected, the user SHALL see: card number input (grouped in fours with live formatting), MM/YY expiry, CVV, and name on card. The card network (Visa, Mastercard, or RuPay) SHALL be detected from the card number prefix and displayed.

#### Scenario: Card number formats in groups of four
- **WHEN** the user types a card number
- **THEN** digits are automatically grouped with spaces as XXXX XXXX XXXX XXXX

#### Scenario: Card network detected and shown
- **WHEN** the user enters enough digits for network detection (first 1–6 digits)
- **THEN** the detected network logo or label (Visa, Mastercard, or RuPay) is shown next to the input

#### Scenario: All card fields required
- **WHEN** the user attempts to place an order with any card field empty or invalid
- **THEN** inline errors identify the missing or invalid fields and the order is not placed

### Requirement: Net banking payment method
When Net Banking is selected, the user SHALL see popular banks as quick-pick options and a full bank list (dropdown or searchable list) for less common banks.

#### Scenario: Popular bank selected via quick pick
- **WHEN** the user clicks a popular bank logo or button
- **THEN** that bank is selected and no further input is needed

#### Scenario: Bank selected from full list
- **WHEN** the user selects a bank from the full bank list
- **THEN** that bank is selected and the quick-pick highlights reset

### Requirement: Cash on Delivery — ₹5,000 limit
COD SHALL only be available when the final payable amount is ₹5,000 or below. If the total exceeds ₹5,000, COD SHALL be shown as disabled with an explanation.

#### Scenario: COD available below limit
- **WHEN** the payable amount is ₹5,000 or below
- **THEN** COD is a selectable payment option

#### Scenario: COD disabled above limit
- **WHEN** the payable amount exceeds ₹5,000
- **THEN** COD is shown as disabled with a message explaining the ₹5,000 limit

### Requirement: Pay button state and amount display
The Pay button SHALL display the exact final payable amount. It SHALL remain disabled until both the address is valid and the selected payment method has all required inputs filled correctly. Double-tapping or clicking multiple times SHALL be blocked during payment processing.

#### Scenario: Pay button disabled when form is incomplete
- **WHEN** required address or payment fields are missing or invalid
- **THEN** the Pay button is visually disabled and cannot be clicked

#### Scenario: Pay button shows exact amount
- **WHEN** the checkout page is loaded
- **THEN** the Pay button label shows the exact payable amount (e.g. "Pay ₹1,348")

#### Scenario: Double-tap blocked during processing
- **WHEN** the user clicks Pay and the simulated processing state begins
- **THEN** subsequent clicks on Pay are ignored until the flow completes or fails

### Requirement: Responsive order summary layout
The order summary SHALL be displayed as a sticky panel at the bottom or side on mobile and as a fixed side panel on desktop, always showing the final amount.

#### Scenario: Side panel on desktop
- **WHEN** the viewport is ≥1024px wide
- **THEN** the order summary is rendered as a persistent side panel alongside the form

#### Scenario: Sticky summary on mobile
- **WHEN** the viewport is below 1024px
- **THEN** the order summary is accessible via a sticky element (e.g. sticky bottom bar or collapsible panel)

### Requirement: Simulate payment and place order
Clicking Pay SHALL validate all inputs, show a mock processing state, then navigate to the order success page. No real payment data is transmitted.

#### Scenario: Valid form placed
- **WHEN** all address fields are valid, a payment method with all required inputs is selected, and the user clicks Pay
- **THEN** a mock processing state is shown briefly, then the user is navigated to the order success page

#### Scenario: Invalid form blocks order placement
- **WHEN** the user clicks Pay with invalid or missing required fields
- **THEN** validation errors are shown and the order is not placed

#### Scenario: Payment simulation only
- **WHEN** the user submits any payment method
- **THEN** no real API call is made; the payment always succeeds after the simulated delay
