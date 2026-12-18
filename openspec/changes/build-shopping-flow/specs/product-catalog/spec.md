# Spec Delta

## Purpose

Provides users with a browsable, searchable, filterable, and sortable catalog of mock products, allowing variant selection and adding items to the shopping cart.

## ADDED Requirements

### Requirement: Display product listing page
The page SHALL render a hero section with the headline "GOOD FINDS. BETTER VIBES." and a grid of at least 12 mock products, each showing image, name, category, current price, MRP (original price) struck through, calculated discount percentage, and an optional badge (BESTSELLER, NEW, TRENDING).

#### Scenario: Page loads with all products visible
- **WHEN** the user navigates to the root route
- **THEN** all mock products are displayed in a responsive grid with images, names, prices, and badges where applicable

#### Scenario: Product with original price shows MRP and discount percentage
- **WHEN** a product has both a current price and an original price (MRP)
- **THEN** the MRP is visually struck through and the computed discount percentage (e.g. "−23%") is displayed on the card

### Requirement: Display product listing loading and empty states
The page SHALL show a skeleton loading state while the product data is initialising, and a meaningful empty state when no products match active filters or search.

#### Scenario: Loading state shown on initial render
- **WHEN** the product listing page mounts before products are ready to display
- **THEN** skeleton placeholder cards are shown in place of real product cards

#### Scenario: Empty state shown when filters yield no results
- **WHEN** the applied search term or category filter matches no products
- **THEN** an empty state message is displayed with a prompt to clear filters

### Requirement: Search products by name
The page SHALL filter the displayed product list in real time as the user types in the search field, matching against product name (case-insensitive).

#### Scenario: User searches for a product
- **WHEN** the user types a search term in the search field
- **THEN** only products whose names contain the search term are shown

#### Scenario: No search results
- **WHEN** the search term matches no product names
- **THEN** an empty state is displayed instead of the product grid

### Requirement: Filter products by category
The page SHALL provide category filter controls. Selecting a category SHALL show only products in that category. An "All" option SHALL show every product.

#### Scenario: User selects a category filter
- **WHEN** the user clicks a category chip
- **THEN** only products belonging to that category are displayed

#### Scenario: User selects All
- **WHEN** the user clicks the "All" category chip
- **THEN** every product is displayed regardless of category

### Requirement: Sort products by price and discount
The page SHALL provide sort controls for price ascending, price descending, and discount percentage descending, applied on top of active filters and search.

#### Scenario: Sort low to high
- **WHEN** the user selects "Price: Low to High"
- **THEN** the filtered product list is re-ordered with the cheapest product first

#### Scenario: Sort high to low
- **WHEN** the user selects "Price: High to Low"
- **THEN** the filtered product list is re-ordered with the most expensive product first

#### Scenario: Sort by discount
- **WHEN** the user selects "Discount: High to Low"
- **THEN** the filtered product list is re-ordered with the highest discount percentage first

### Requirement: Select product variant
Products that have variants (e.g., size, color) SHALL display variant selectors. A variant MUST be selected before the item can be added to the cart.

#### Scenario: User selects a variant
- **WHEN** the user clicks a variant option on a product card
- **THEN** that variant is marked as selected and the add-to-bag button becomes active

#### Scenario: Attempting to add without selecting variant
- **WHEN** a product has variants and the user clicks add-to-bag before selecting a variant
- **THEN** the add action is blocked and feedback prompts the user to choose a variant

### Requirement: Add product to cart
The page SHALL allow users to add a product (with its selected variant, if applicable) to the cart. Adding an item SHALL show a toast notification confirming the addition.

#### Scenario: User adds an item
- **WHEN** the user clicks the add-to-bag button on a product
- **THEN** the item is added to the cart, the navbar bag counter increments, and a toast appears confirming the addition

#### Scenario: Adding the same item again increments quantity
- **WHEN** the user adds an item that is already in the cart with the same variant
- **THEN** that cart entry's quantity is incremented by one instead of creating a duplicate entry

### Requirement: Display navbar with cart count
The navbar SHALL show the Quickeee logo, a search field, and a shopping bag icon displaying the total number of items currently in the cart.

#### Scenario: Cart count reflects cart contents
- **WHEN** the cart contains items
- **THEN** the bag icon shows a badge with the total item count

#### Scenario: Cart count is zero when cart is empty
- **WHEN** the cart is empty
- **THEN** no badge is shown on the bag icon (or the badge shows zero)
