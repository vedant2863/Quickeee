# Spec Delta

## Purpose

Displays a complete, accurate summary of the successfully placed mock order — including order ID, items, payment method, delivery address, and estimated delivery date — with an animated success experience.

## ADDED Requirements

### Requirement: Display order success page
The order success page SHALL show the headline "IT'S YOURS!", an animated checkmark, and all details of the most recently placed order.

#### Scenario: Success page renders after order placement
- **WHEN** the user is navigated to the order success page after placing an order
- **THEN** the animated checkmark plays and all order details are displayed

#### Scenario: Direct navigation without an order redirects
- **WHEN** the user navigates directly to the success URL without having placed an order
- **THEN** the user is redirected to the product listing page

### Requirement: Show accurate order details
The page SHALL display: a unique mock order ID, order date and time, payment method used, payment status (simulated "Paid" or "COD"), all ordered products with quantities and prices, delivery address, final amount paid, and estimated delivery date.

#### Scenario: Order ID is unique per order
- **WHEN** an order is placed
- **THEN** a unique order ID is generated and displayed (e.g., QK-XXXXXXXX format)

#### Scenario: Order date and time shown
- **WHEN** the success page is displayed
- **THEN** both the date and time of the order are shown

#### Scenario: Ordered items match cart contents at checkout
- **WHEN** the success page is displayed
- **THEN** every product, variant, quantity, and price shown matches exactly what was in the cart when the order was placed

#### Scenario: Delivery address matches entered address
- **WHEN** the success page is displayed
- **THEN** the delivery address shown is identical to the address confirmed during checkout

#### Scenario: Estimated delivery date is shown
- **WHEN** the success page is displayed
- **THEN** an estimated delivery date is shown (e.g., 3–5 business days from order date)

### Requirement: Animate success checkmark
The order success page SHALL play a smooth animated checkmark when it first loads.

#### Scenario: Checkmark animation plays on mount
- **WHEN** the success page mounts
- **THEN** the checkmark icon animates in (draw or scale animation) within the first two seconds

### Requirement: Continue shopping from success page
The page SHALL provide a "Continue Shopping" button that takes the user back to the product listing and clears the active cart.

#### Scenario: Continue shopping clears cart
- **WHEN** the user clicks "Continue Shopping"
- **THEN** the cart is cleared and the user is navigated to the product listing page

### Requirement: Simulated payment failure path (optional)
If time permits, the system MAY support a mock payment failure scenario triggered by a designated test UPI ID (e.g. `fail@upi`). The failure path SHALL show an error state and offer a retry option that returns the user to the checkout page.

#### Scenario: Mock failure triggered
- **WHEN** the user submits UPI ID `fail@upi`
- **THEN** after the simulated processing delay, a payment failure screen is shown with a "Retry" button

#### Scenario: Retry returns to checkout
- **WHEN** the user clicks "Retry" on the failure screen
- **THEN** they are returned to the checkout page with their form data intact
