# Chanel Test Automation Suite

This repository contains automated test cases for the Chanel booking system using Playwright.

## Overview

The test suite covers the complete user journey for Chanel's microsite booking system, including:

- **Sign In Functionality** (TC001-TC008)
- **Homepage and Navigation** (TC009-TC017)
- **Booking Management** (TC018-TC053)
- **Schedule Management** (TC054-TC069)
- **Personal Details** (TC070-TC071)
- **Booking Validation** (TC072-TC089)

## Test Environment

- **Microsite URL**: https://chn.thedgroup.com.my/auth/sign-in
- **Test Framework**: Playwright
- **Browser Support**: Chrome, Firefox, Safari, Mobile Chrome, Mobile Safari

## Test Data

### User Roles and Login Credentials

| Phone Number | Role |
|--------------|------|
| 100000001 | Customer Care |
| 100000002 | Beauty Advisor |
| 100000003 | Skincare Therapist |
| 100000004 | Counter Manager |
| 100000005 | Area Retail Manager |
| 100000006 | SUPERADMIN |

### Booking Test Users

- User 1: 137336651
- User 2: 183234651

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npm run install-browsers
```

## Running Tests

### All Tests
```bash
npm test
```

### Specific Test Suites
```bash
npm run test:smoke      # Quick smoke tests
npm run test:signin     # Sign in functionality
npm run test:homepage   # Homepage and navigation
npm run test:booking    # Booking flow
npm run test:schedule   # Schedule management
npm run test:validate   # Booking validation
npm run test:profile    # Profile management
```

### Debug Mode
```bash
npm run test:debug
```

### View Reports
```bash
npm run report
```

## Test Structure

```
tests/
├── data/
│   └── testData.js        # Test data and constants
├── pages/
│   ├── SignInPage.js      # Sign in page object model
│   ├── HomePage.js        # Homepage page object model
│   └── BookingPage.js     # Booking page object model
├── signIn.spec.js         # Sign in tests (TC001-TC008)
├── homepage.spec.js       # Homepage tests (TC009-TC017)
├── booking.spec.js        # Booking tests (TC018-TC053)
├── schedule.spec.js       # Schedule tests (TC054-TC069)
├── validateBooking.spec.js # Validation tests (TC072-TC089)
├── profile.spec.js        # Profile tests (TC070-TC071)
└── smoke.spec.js          # Basic smoke tests
```

## Key Test Cases

### Critical Path Tests
- **TC006**: Login with valid credentials
- **TC021**: Booking with existing user
- **TC045**: Confirm booking date and time
- **TC075**: Validate existing booking
- **TC083**: Check-in process

### Smoke Tests
- **TC001**: Basic site accessibility
- **TC002**: Phone number input validation
- **TC011**: Username display verification

### Security Tests
- **TC003**: Password masking
- **TC005**: Invalid credential handling
- **TC071**: Logout functionality

## Role-Based Testing

Different test scenarios are executed based on user roles:

- **Customer Care**: Basic booking and management
- **Beauty Advisor**: Booking validation and check-in
- **Skincare Therapist**: Client management and validation
- **Counter Manager**: Admin functions and reporting
- **Area Retail Manager**: Full access and management
- **SUPERADMIN**: Complete system access

## Test Data Management

Test data is centralized in `tests/data/testData.js` and includes:
- User credentials for different roles
- Booking user numbers
- URL configurations
- Timeout settings

## Reporting

Tests generate HTML reports with:
- Test execution results
- Screenshots on failure
- Video recordings for failed tests
- Trace files for debugging

## Configuration

Test configuration is managed in `playwright.config.js` with:
- Multi-browser support
- Mobile device testing
- Parallel execution
- Retry policies
- Custom timeouts

## Contributing

When adding new test cases:
1. Follow the existing page object model pattern
2. Use consistent locator strategies
3. Add appropriate test data to `testData.js`
4. Include both positive and negative test scenarios
5. Ensure tests are independent and can run in any order

## Troubleshooting

### Common Issues

1. **Browser Installation**: Run `npm run install-browsers`
2. **Network Timeouts**: Increase timeout values in config
3. **Element Not Found**: Verify locators match current UI
4. **Login Issues**: Check test credentials are valid

### Debug Tips

- Use `npm run test:debug` for step-by-step debugging
- Enable `--headed` mode to see browser actions
- Check console logs for application errors
- Verify network requests in browser dev tools