// Test data validation utility
import { TEST_USERS, BOOKING_USERS, TEST_PASSWORDS, URLS, TIMEOUTS } from './testData.js';

export function validateTestData() {
  const validations = [];

  // Validate TEST_USERS
  Object.entries(TEST_USERS).forEach(([role, phoneNumber]) => {
    if (!phoneNumber || phoneNumber.length < 9) {
      validations.push(`Invalid phone number for ${role}: ${phoneNumber}`);
    }
  });

  // Validate BOOKING_USERS
  Object.entries(BOOKING_USERS).forEach(([user, phoneNumber]) => {
    if (!phoneNumber || phoneNumber.length < 9) {
      validations.push(`Invalid booking user phone number for ${user}: ${phoneNumber}`);
    }
  });

  // Validate URLs
  Object.entries(URLS).forEach(([page, url]) => {
    if (!url || !url.startsWith('/')) {
      validations.push(`Invalid URL for ${page}: ${url}`);
    }
  });

  // Validate TIMEOUTS
  Object.entries(TIMEOUTS).forEach(([type, timeout]) => {
    if (!timeout || timeout < 1000) {
      validations.push(`Invalid timeout for ${type}: ${timeout}`);
    }
  });

  return {
    isValid: validations.length === 0,
    errors: validations
  };
}

export function getTestDataSummary() {
  return {
    userRoles: Object.keys(TEST_USERS).length,
    bookingUsers: Object.keys(BOOKING_USERS).length,
    urls: Object.keys(URLS).length,
    timeouts: Object.keys(TIMEOUTS).length
  };
}