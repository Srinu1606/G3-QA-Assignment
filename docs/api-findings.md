# Restful-Booker API Findings (Docs vs. Actual Behaviour)

**System Under Test:** `https://restful-booker.herokuapp.com/`  
**Documentation Checked:** `https://restful-booker.herokuapp.com/apidoc/index.html` (`/apidoc/api_data.json`)

This document lists behaviours observed during live API probing that contradict the API documentation or standard REST conventions, along with the automated test strategy decision (**Fail**, **Skip**, or **Assert Current Behaviour**) and rationale for each.

---

### 1. `GET /booking?checkin=YYYY-MM-DD` excludes exact-match check-in dates (`>` instead of `>=`)
- **Documented Behaviour:** `GetBookingIds` states the `checkin` parameter returns *"bookings that have a checkin date greater than or equal to the set checkin date."*
- **Observed Behaviour:** Bookings whose `checkin` equals the queried date are omitted (e.g., querying `?checkin=2026-12-20` omitted bookings `1775` & `1778`, while `?checkin=2026-12-19` returned them). The filter implements strict `>` instead of `>=`. Evidence: [api-checkin-2026-12-20.png](evidence/api-checkin-2026-12-20.png), [api-checkin-2026-12-19.png](evidence/api-checkin-2026-12-19.png).
- **Automated Test Decision:** **Fail** (via `test.fail()` linked to a bug ticket)
- **Why:** This directly breaks an explicit documented contract and causes real missed records in date searches. Asserting the buggy `>` behaviour would normalize a functional defect; using `test.fail()` keeps the failure visible and tracked until fixed without blocking unrelated PRs, and alerts the team automatically once fixed.

---

### 2. `POST /booking` crashes with `500 Internal Server Error` on missing required fields
- **Documented Behaviour:** `CreateBooking` defines `firstname`, `lastname`, `totalprice`, `depositpaid`, `bookingdates.checkin`, `bookingdates.checkout`, and `additionalneeds` as required (`optional: false`). By comparison, `PUT /booking/:id` with missing fields returns `400 Bad Request`.
- **Observed Behaviour:** Sending `POST /booking` with `{"firstname": "OnlyFirst"}` returns **`500 Internal Server Error`** (`Internal Server Error`).
- **Automated Test Decision:** **Fail** against a strict `400` contract (or temporarily **Assert Current Behaviour** at `>= 400` while tracking a defect)
- **Why:** Bad client input should be rejected cleanly with `400 Bad Request`, never an unhandled `500` server crash. In the current suite (`tests/api/booking.spec.ts`), the negative test asserts `status >= 400` so CI proves invalid payloads do not succeed, while a defect is logged to tighten the server validation and expected status to `400`.

---

### 3. `POST /booking` accepts inverted dates (`checkout < checkin`) and negative `totalprice`
- **Documented Behaviour:** `CreateBooking` accepts numeric `totalprice` and date fields `checkin` / `checkout` with no validation error responses documented.
- **Observed Behaviour:** `POST /booking` returns **`200 OK`** and persists bookings with `checkout` earlier than `checkin` (e.g., `checkin: "2026-12-25"`, `checkout: "2026-12-10"`) and negative `totalprice` (e.g., `-50`).
- **Automated Test Decision:** **Skip** (with a linked bug ticket until validation rules are implemented)
- **Why:** Asserting `200 OK` on `-50` or inverted dates would treat corrupt business data as valid, while letting an unimplemented validation rule fail every CI build adds noise. Skipping with a tracked ticket keeps the gap explicit until backend validation is built.

---

### 4. `POST /booking` succeeds without `additionalneeds` despite docs marking it required
- **Documented Behaviour:** `CreateBooking` marks `additionalneeds` as required (`optional: false`).
- **Observed Behaviour:** Omitting `additionalneeds` returns **`200 OK`** and creates the booking normally.
- **Automated Test Decision:** **Assert Current Behaviour**
- **Why:** Treating an optional note field as optional is sensible product behaviour and does not break consumers. Failing CI over a documentation inaccuracy creates unnecessary churn; logging a low-priority documentation update is the right fix.

---

### 5. `POST /auth` with invalid credentials returns `200 OK` instead of `401 Unauthorized`
- **Documented Behaviour:** `CreateToken` only documents `200 OK` with `{"token": "..."}`; error status codes are undocumented.
- **Observed Behaviour:** Invalid username/password returns **`200 OK`** with `{"reason": "Bad credentials"}` and no `token`.
- **Automated Test Decision:** **Assert Current Behaviour**
- **Why:** Authentication security itself works—no token is issued for invalid credentials—so the risk is only a non-standard HTTP status code. `tests/api/auth.spec.ts` asserts that `token` is `undefined` and `reason === "Bad credentials"` so negative auth coverage remains active without breaking CI.

---

### 6. Non-standard status codes on `DELETE` (`201` / `405`) and unauthenticated writes (`403`)
- **Documented Behaviour:** `DeleteBooking` documents `201 Created` on success and does not document error status codes. `POST /booking` documents `200 OK` (rather than `201 Created`).
- **Observed Behaviour:**
  - `DELETE /booking/:id` returns **`201 Created`** on deletion, and **`405 Method Not Allowed`** when deleting a non-existent or already-deleted ID (instead of `404 Not Found`).
  - Unauthenticated `PUT`, `PATCH`, and `DELETE` return **`403 Forbidden`** (instead of `401 Unauthorized`).
- **Automated Test Decision:** **Assert Current Behaviour**
- **Why:** `201` on `DELETE` is explicitly documented by the service, and `403` reliably blocks unauthorized writes. Failing CI on legacy status codes that all clients already expect would halt delivery; asserting the documented/current codes keeps CRUD and auth-protection tests reliable while tracking REST-standardization as tech debt.

---

### 7. Unsupported `Accept` header returns `418 I'm a teapot`
- **Documented Behaviour:** `Accept` header documentation lists `application/json` or `application/xml` with no error code documented for unsupported media types.
- **Observed Behaviour:** Sending `Accept: text/plain` on `POST /booking` returns **`418 I'm a teapot`**.
- **Automated Test Decision:** **Assert Current Behaviour** (in client headers / negative test)
- **Why:** Ensuring `BookingClient` always sets `Accept: application/json` prevents accidental `418` failures across tests, while any dedicated negative header check should log a defect recommending `406 Not Acceptable`.
