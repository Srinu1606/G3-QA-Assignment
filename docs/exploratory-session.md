# Exploratory Testing Session — `problem_user`

## Session Charter & Metadata
- **Tester:** Srinivas Balivada
- **Target:** `https://www.saucedemo.com/`
- **Account Used:** `problem_user` / `secret_sauce`
- **Charter:** Explore the full end-to-end Swag Labs shopping experience (authentication, catalog browsing, sorting, product detail pages, Dynamic Catalog views, cart management, checkout, and sidebar navigation) to uncover functional, UI, and launch-readiness defects.
- **Browser / Environment:** Google Chrome on Windows 11 (desktop viewport)

---

## Session Notes (Observations Beyond the Top 5)
1. **Browser Password Breach Alert (Non-Bug):** On login with `secret_sauce`, Google Chrome Password Manager raised a *"Change your password — found in a data breach"* dialog. Confirmed this is browser-level leak detection triggered by the public demo password, not an application defect (automated tests avoid this via clean incognito/Playwright contexts).
2. **Product Copy (`carry.allTheThings()`):** `Sauce Labs Backpack` description uses developer-style syntax (`carry.allTheThings()`). Observed as Sauce Labs brand copy (also present for `standard_user`), noted as a minor UX/copywriting consideration if launching to general consumers.
3. **Sidebar "About" Link Returns 404:** Clicking **About** in the left navigation menu redirects to `https://saucelabs.com/error/404` (*"ERROR 404: This page lost its AURA..."*). Evidence: [note-about-link-404.jpg](evidence/note-about-link-404.jpg).
4. **Reset App State UI Desync:** Clicking **Reset App State** clears the cart badge in the header, but `Sauce Labs Backpack` on `/inventory.html` remains stuck showing **Remove** instead of reverting to **Add to cart**. Evidence: [note-reset-app-state-button-desync.jpg](evidence/note-reset-app-state-button-desync.jpg).
5. **Dynamic Catalog — Slider & Spinner Views:** Navigating to **Dynamic Catalog → Slider** (`/dynamic-catalog-slider.html`) and **Dynamic Catalog → Spinner** (`/dynamic-catalog-spinner.html`) renders the actual product images, unlike `/inventory.html`, **but** neither view offers an **Add to cart** button or clickable navigation to product details. Evidence: [note-dynamic-catalog-slider.png](evidence/note-dynamic-catalog-slider.png), [note-dynamic-catalog-spinner.jpg](evidence/note-dynamic-catalog-spinner.jpg).
6. **Checkout Allowed with Empty Cart:** On `/cart.html` with 0 items in the cart, the **Checkout** button stays enabled and clicking it navigates to `/checkout-step-one.html` instead of blocking or prompting the user to add items first. Evidence: [note-empty-cart-page.png](evidence/note-empty-cart-page.png), [note-empty-cart-checkout-allowed.png](evidence/note-empty-cart-checkout-allowed.png).
7. **Postal Code Input Validation:** In Checkout Step One, **Zip/Postal Code** accepts arbitrary 13-character alphanumeric input (`823473247y234`) with no length or format validation. Evidence: [bug1-checkout-lastname-overwrites-firstname.png](evidence/bug1-checkout-lastname-overwrites-firstname.png).

---

## Top 5 Bug Reports (Ranked by Severity & Priority)

### Bug 1: Typing in Checkout "Last Name" overwrites "First Name" and blocks order completion
- **Severity:** Critical *(complete checkout/revenue blocker — orders cannot be placed)*
- **Priority:** P0
- **Steps to Reproduce:**
  1. Log in as `problem_user` and add `Sauce Labs Backpack` to the cart.
  2. Open the Cart page and click **Checkout**.
  3. Enter a first name in **First Name**, then type a last name in **Last Name** (e.g., `Balivada`).
  4. Enter a Zip/Postal Code (e.g., `823473247y234`) and click **Continue**.
- **Expected Result:** **First Name** and **Last Name** store independent multi-character values, and clicking **Continue** advances to **Checkout: Overview**.
- **Actual Result:** Typing in **Last Name** overwrites **First Name** (retaining only a single character, `d`) while leaving **Last Name** empty; clicking **Continue** displays `Error: Last Name is required` and blocks checkout.
- **Evidence:** [bug1-checkout-lastname-overwrites-firstname.png](evidence/bug1-checkout-lastname-overwrites-firstname.png)

---

### Bug 2: Product links route to wrong product detail pages or `ITEM NOT FOUND` (`$√-1`)
- **Severity:** High *(wrong product/price shown or dead detail page with broken price)*
- **Priority:** P1
- **Steps to Reproduce:**
  1. Log in as `problem_user` on `/inventory.html`.
  2. Click the title **Sauce Labs Backpack** (`$29.99`).
  3. Return to `/inventory.html` and click **Sauce Labs Fleece Jacket** (`$49.99`).
- **Expected Result:** Each product link opens its own matching detail page with accurate title, image, description, and price.
- **Actual Result:** Clicking **Sauce Labs Backpack** opens the **Sauce Labs Fleece Jacket** (`$49.99`) detail page; clicking **Sauce Labs Fleece Jacket** navigates to `/inventory-item.html?id=6`, displaying `ITEM NOT FOUND`, an invalid price of `$√-1`, and an active **Add to cart** button.
- **Evidence:** [bug2a-backpack-card.jpg](evidence/bug2a-backpack-card.jpg), [bug2b-wrong-fleece-jacket-detail.jpg](evidence/bug2b-wrong-fleece-jacket-detail.jpg), [bug2c-fleece-jacket-item-not-found.jpg](evidence/bug2c-fleece-jacket-item-not-found.jpg)

---

### Bug 3: All product thumbnails on the Products page display a placeholder dog image
- **Severity:** High *(visual catalog integrity broken across all 6 products)*
- **Priority:** P1
- **Steps to Reproduce:**
  1. Log in as `problem_user`.
  2. Inspect all 6 product cards on `/inventory.html`.
- **Expected Result:** Each product card displays its respective product photograph.
- **Actual Result:** Every product card displays the same dog-with-tennis-ball placeholder image instead of product photography.
- **Evidence:** [bug3-wrong-dog-images-and-remove-broken.jpg](evidence/bug3-wrong-dog-images-and-remove-broken.jpg)

---

### Bug 4: Product sort dropdown does not reorder products on `/inventory.html`
- **Severity:** Medium *(catalog sorting by name or price is non-functional)*
- **Priority:** P2
- **Steps to Reproduce:**
  1. Log in as `problem_user` on `/inventory.html`.
  2. Open the sort dropdown (currently showing `Name (A to Z)`).
  3. Select `Name (Z to A)`, `Price (low to high)`, or `Price (high to low)`.
- **Expected Result:** The selected sort option updates and the product grid reorders accordingly.
- **Actual Result:** Selecting any sort option fails to reorder the catalog; items remain in their initial default order (`$29.99`, `$9.99`, `$15.99`, `$49.99`, ...).
- **Evidence:** [bug4-sort-dropdown-unresponsive.jpg](evidence/bug4-sort-dropdown-unresponsive.jpg)

---

### Bug 5: Clicking "Remove" on the Products page does not remove items from the cart
- **Severity:** Medium *(broken inline remove button; workaround exists via Cart page)*
- **Priority:** P2
- **Steps to Reproduce:**
  1. Log in as `problem_user` on `/inventory.html`.
  2. Click **Add to cart** on `Sauce Labs Backpack` and `Sauce Labs Bike Light` (cart badge shows `2`).
  3. Click **Remove** on `Sauce Labs Backpack` or `Sauce Labs Bike Light` on `/inventory.html`.
- **Expected Result:** The item is removed from the cart, the badge count decreases, and the button resets to **Add to cart**.
- **Actual Result:** Clicking **Remove** on `/inventory.html` has no effect—the button remains **Remove** and the cart badge stays at `2` (removing items from `/cart.html` still works).
- **Evidence:** [bug3-wrong-dog-images-and-remove-broken.jpg](evidence/bug3-wrong-dog-images-and-remove-broken.jpg)
