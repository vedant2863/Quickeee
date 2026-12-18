# Spec Delta

## Purpose

Allows users to browse available coupons, apply one at a time, and receive accurate discount calculations with clear feedback on eligibility and validity.

## ADDED Requirements

### Requirement: Display available coupons split by eligibility
The coupons page SHALL display at least five coupons divided into two sections: "Available" (coupons the cart currently qualifies for) and "Unavailable" (coupons the cart does not qualify for). Each coupon SHALL show its code, title, description, minimum order value, expiry date, and discount terms. Unavailable coupons SHALL show the reason (e.g. "Add ₹240 more to unlock").

#### Scenario: Available coupons shown when cart qualifies
- **WHEN** the user navigates to the coupons page with a cart that meets a coupon's minimum order
- **THEN** that coupon appears in the "Available" section

#### Scenario: Unavailable coupon shows shortfall reason
- **WHEN** the cart subtotal is below a coupon's minimum order requirement
- **THEN** that coupon appears in the "Unavailable" section with a message stating how much more the user must spend

#### Scenario: Expired coupon is visually marked
- **WHEN** a coupon's expiry date has passed
- **THEN** it is shown with an "Expired" label and cannot be applied

### Requirement: Apply a coupon and return to bag
The user SHALL be able to apply a coupon by clicking an "Apply" button on a coupon card or by typing the code into an input field. Only one coupon SHALL be active at a time. After successfully applying a coupon, the user SHALL be navigated back to the shopping bag with updated totals.

#### Scenario: User applies a valid coupon
- **WHEN** the user applies a valid coupon code with an eligible cart
- **THEN** the coupon is marked as applied, the discount is reflected in the price summary, and the user is navigated back to the shopping bag

#### Scenario: Applying a second coupon replaces the first
- **WHEN** the user applies a coupon while another is already active
- **THEN** the first coupon is removed and the new one is applied

### Requirement: Remove an applied coupon
The user SHALL be able to remove the currently applied coupon, which restores the original pricing.

#### Scenario: User removes an applied coupon
- **WHEN** the user clicks "Remove" on the active coupon
- **THEN** the discount is removed and the price summary reflects the original amounts

### Requirement: Validate coupon eligibility
The system SHALL enforce each coupon's conditions: minimum order value, expiry, and applicability. Invalid or ineligible coupon attempts SHALL show a clear error message.

#### Scenario: Coupon with minimum order requirement not met
- **WHEN** the user attempts to apply a coupon that requires a minimum order amount not reached by the cart subtotal
- **THEN** the coupon is not applied and an error message states the minimum required

#### Scenario: Expired coupon application attempt
- **WHEN** the user attempts to apply an expired coupon code
- **THEN** the coupon is not applied and an error message indicates the coupon has expired

#### Scenario: Unknown coupon code entered
- **WHEN** the user types an unrecognised coupon code into the input and submits it
- **THEN** an error message states the coupon code is invalid

### Requirement: Calculate coupon discounts correctly
The system SHALL compute flat (fixed-amount), percentage, and free-shipping discounts. Percentage discounts SHALL respect a maximum cap where defined.

#### Scenario: Flat discount applied
- **WHEN** a flat-discount coupon (e.g., FIRST100 giving ₹100 off) is applied
- **THEN** the discount shown equals exactly ₹100

#### Scenario: Percentage discount with cap applied
- **WHEN** a percentage-discount coupon with a maximum cap is applied and the computed percentage exceeds the cap
- **THEN** the discount shown equals the cap amount, not the computed percentage

#### Scenario: Free-shipping coupon applied
- **WHEN** the FREESHIP coupon is applied
- **THEN** the delivery charge becomes ₹0 and the total is reduced accordingly
