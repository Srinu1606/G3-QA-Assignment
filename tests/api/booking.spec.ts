import { buildUniqueBooking } from '@data/booking.data';
import { expect, test } from '@fixtures/api.fixture';
import { BookingPayload, CreatedBookingResponse } from '@utils/types';

test.describe('Restful-Booker Booking API @api', () => {
  test('@smoke POST /booking creates a booking and GET /booking/:id retrieves it', async ({
    bookingClient,
    authToken,
  }) => {
    const payload = buildUniqueBooking();
    const createRes = await bookingClient.createBooking(payload);
    expect(createRes.status()).toBe(200);

    const created = (await createRes.json()) as CreatedBookingResponse;
    expect(created.bookingid).toBeGreaterThan(0);
    expect(created.booking).toEqual(payload);

    const getRes = await bookingClient.getBooking(created.bookingid);
    expect(getRes.status()).toBe(200);
    expect(await getRes.json()).toEqual(payload);

    // Cleanup self-created test data
    await bookingClient.deleteBooking(created.bookingid, authToken);
  });

  test('@regression GET /booking/:id returns 404 for a non-existent booking', async ({ bookingClient }) => {
    const response = await bookingClient.getBooking(999_999_999);
    expect(response.status()).toBe(404);
  });

  test('@regression PUT /booking/:id performs a full update with valid token', async ({
    bookingClient,
    authToken,
  }) => {
    const initial = buildUniqueBooking();
    const createRes = await bookingClient.createBooking(initial);
    const { bookingid } = (await createRes.json()) as CreatedBookingResponse;

    const updatedPayload: BookingPayload = buildUniqueBooking({
      firstname: 'UpdatedFirst',
      lastname: 'UpdatedLast',
      totalprice: 499,
      depositpaid: false,
      additionalneeds: 'Airport pickup',
    });

    const updateRes = await bookingClient.updateBooking(bookingid, updatedPayload, authToken);
    expect(updateRes.status()).toBe(200);
    expect(await updateRes.json()).toEqual(updatedPayload);

    await bookingClient.deleteBooking(bookingid, authToken);
  });

  test('@regression PATCH /booking/:id partially updates booking fields with valid token', async ({
    bookingClient,
    authToken,
  }) => {
    const initial = buildUniqueBooking({ firstname: 'BeforePatch', totalprice: 150 });
    const createRes = await bookingClient.createBooking(initial);
    const { bookingid } = (await createRes.json()) as CreatedBookingResponse;

    const patchRes = await bookingClient.partialUpdateBooking(
      bookingid,
      { firstname: 'AfterPatch', totalprice: 325 },
      authToken,
    );
    expect(patchRes.status()).toBe(200);

    const patchedBody = (await patchRes.json()) as BookingPayload;
    expect(patchedBody.firstname).toBe('AfterPatch');
    expect(patchedBody.totalprice).toBe(325);
    expect(patchedBody.lastname).toBe(initial.lastname);

    await bookingClient.deleteBooking(bookingid, authToken);
  });

  test('@smoke DELETE /booking/:id removes a booking and subsequent GET returns 404', async ({
    bookingClient,
    authToken,
  }) => {
    const createRes = await bookingClient.createBooking(buildUniqueBooking());
    const { bookingid } = (await createRes.json()) as CreatedBookingResponse;

    const deleteRes = await bookingClient.deleteBooking(bookingid, authToken);
    // Restful-Booker returns 201 Created for successful DELETE requests.
    expect(deleteRes.status()).toBe(201);

    const getAfterDelete = await bookingClient.getBooking(bookingid);
    expect(getAfterDelete.status()).toBe(404);
  });

  test('@regression PUT, PATCH, and DELETE reject unauthenticated requests with 403', async ({
    bookingClient,
    authToken,
  }) => {
    const initial = buildUniqueBooking();
    const createRes = await bookingClient.createBooking(initial);
    const { bookingid } = (await createRes.json()) as CreatedBookingResponse;

    const putRes = await bookingClient.updateBooking(bookingid, initial);
    const patchRes = await bookingClient.partialUpdateBooking(bookingid, { firstname: 'Hacker' });
    const deleteRes = await bookingClient.deleteBooking(bookingid);

    expect(putRes.status()).toBe(403);
    expect(patchRes.status()).toBe(403);
    expect(deleteRes.status()).toBe(403);

    await bookingClient.deleteBooking(bookingid, authToken);
  });

  test('@regression POST /booking rejects malformed payload missing required fields', async ({
    bookingClient,
  }) => {
    const badRes = await bookingClient.createBooking({ firstname: 'OnlyFirstName' });
    // Restful-Booker fails with HTTP 500 when required fields (e.g., bookingdates) are missing.
    expect(badRes.status()).toBeGreaterThanOrEqual(400);
  });
});
