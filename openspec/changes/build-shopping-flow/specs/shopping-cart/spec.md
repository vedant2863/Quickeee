# Spec Delta

## Purpose

Manages the user's selected products, quantity adjustments, and real-time price calculations, with cart state persisted to LocalStorage so it survives page refreshes.

## ADDED Requirements

### Requirement: Display shopping bag contents
The shopping bag page SHALL list every item in the cart showing its image, name, selected variant, unit price, and quantity controls.

#### Scenario: Items are displayed correctly
- **WHEN** the user navigates to the shopping bag page with items in the cart
- **THEN** each cart item is shown with its image, name, variant, price, and current quantity

#### Scenario: Empty cart state
- **WHEN** the cart contains no items
- **THEN** an attractive empty-state illustration and message are shown with a link to continue shopping

### Requirement: Adjust item quantity
The shopping bag SHALL provide increment and decrement controls for each cart item. Quantity SHALL NOT decrease below one.

#### Scenario: User increments quantity
- **WHEN** the user clicks the increment button on a cart item
- **THEN** that item's quantity increases by one and all price totals update immediately

#### Scenario: User decrements quantity at one
- **WHEN** the item's current quantity is one and the user clicks the decrement button
- **THEN** the quantity remains at one and no action is taken

### Requirement: Remove item from cart
Each cart item SHALL have a remove control that deletes it from the cart entirely.

#### Scenario: User removes an item
- **WHEN** the user clicks the remove button on a cart item
- **THEN** that item is removed from the cart and the price summary updates

#### Scenario: Removing the last item shows empty state
- **WHEN** the user removes the only remaining item from the cart
- **THEN** the empty-cart state is displayed

### Requirement: Display five-line price breakdown
The bag page SHALL display a price summary with five distinct lines: total MRP (sum of all original prices × quantities), product discount (MRP minus subtotal), coupon discount (from applied coupon), delivery fee, and final payable amount. Each line SHALL update in real time.

#### Scenario: Full price breakdown displayed
- **WHEN** the user has items in the cart and an applied coupon
- **THEN** the summary shows all five lines: total MRP, product discount, coupon discount, delivery fee, and amount payable

#### Scenario: Product discount line reflects savings
- **WHEN** cart items have original prices higher than their current prices
- **THEN** the product discount line shows the total saving across all items

#### Scenario: Coupon discount line hidden when no coupon applied
- **WHEN** no coupon is active
- **THEN** the coupon discount line is either hidden or shows ₹0

### Requirement: Display free-delivery progress nudge
When the cart subtotal is below ₹999, the bag page SHALL show a message of the form "Add ₹X more for free delivery", where X is the difference between ₹999 and the current subtotal.

#### Scenario: Nudge shown below threshold
- **WHEN** the cart subtotal is below ₹999
- **THEN** a message shows the exact amount remaining to qualify for free delivery

#### Scenario: Nudge hidden at or above threshold
- **WHEN** the cart subtotal is ₹999 or more
- **THEN** no "Add ₹X more" nudge is shown; free delivery is confirmed

### Requirement: Change product variant from the bag
Each cart item SHALL allow the user to change its selected variant without removing and re-adding the product.

#### Scenario: User changes variant
- **WHEN** the user selects a different variant option on a cart item
- **THEN** the item's variant is updated in the store and prices recalculate if needed

### Requirement: Link to coupons from the bag
The shopping bag page SHALL provide a visible link or button that navigates to the coupons page. If a coupon is already applied, the applied coupon code SHALL be shown with an option to remove it.

#### Scenario: No coupon applied — link shown
- **WHEN** no coupon is applied
- **THEN** a "View coupons" link is visible in the bag

#### Scenario: Coupon applied — code and remove shown
- **WHEN** a coupon is applied
- **THEN** the applied coupon code is displayed alongside a "Remove" option

### Requirement: Persist cart to LocalStorage
The cart contents SHALL be saved to LocalStorage so they survive a page refresh. Coupon state SHALL also persist.

#### Scenario: Cart survives refresh
- **WHEN** the user refreshes the page after adding items
- **THEN** the same items, quantities, and variants are present in the cart

#### Scenario: Applied coupon survives refresh
- **WHEN** the user refreshes the page with a coupon applied
- **THEN** the same coupon remains applied and the discount is reflected in the price summary

### Requirement: Navigate to checkout from bag
The shopping bag SHALL show a "Proceed to Checkout" button that navigates to the checkout page.

#### Scenario: Proceed to checkout
- **WHEN** the user clicks "Proceed to Checkout" with at least one item in the cart
- **THEN** the user is navigated to the checkout page

#### Scenario: Continue shopping link
- **WHEN** the user clicks the "Continue Shopping" link
- **THEN** the user is navigated back to the product listing page
