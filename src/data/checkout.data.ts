import { CheckoutCustomer } from '@utils/types';

/**
 * Data-driven validation matrix for Swag Labs Checkout Step One.
 */
export const INVALID_CHECKOUT_CASES: CheckoutCustomer[] = [
  {
    caseName: 'missing first name',
    firstName: '',
    lastName: 'Doe',
    postalCode: '500081',
    expectedError: 'Error: First Name is required',
  },
  {
    caseName: 'missing last name',
    firstName: 'Srinivas',
    lastName: '',
    postalCode: '500081',
    expectedError: 'Error: Last Name is required',
  },
  {
    caseName: 'missing postal code',
    firstName: 'Srinivas',
    lastName: 'Balivada',
    postalCode: '',
    expectedError: 'Error: Postal Code is required',
  },
];

export const VALID_CHECKOUT_CUSTOMER: CheckoutCustomer = {
  caseName: 'valid customer',
  firstName: 'Srinivas',
  lastName: 'Balivada',
  postalCode: '500081',
};
