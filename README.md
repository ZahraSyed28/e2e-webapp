# E2E Testing Framework for Web App

Simple Playwright-based e2e testing setup for auth flows.

## What This Does

This project has automated tests for a web app's signup, login, and logout. It basically mimics what a real user would do and checks that everything works. There's also some error handling in there too.

## What's Used

- Playwright for testing
- JavaScript
- Chrome and Firefox

## Project Structure

```
e2e-webapp/
├── tests/
│   └── auth.spec.js          # Tests for auth stuff
├── webapp/                    # The actual web app to test
│   ├── index.html            # Home page
│   ├── signup.html           # Signup page
│   ├── login.html            # Login page
│   └── app.js                # Main logic
├── playwright.config.js       # Config file
├── package.json              # npm stuff
└── README.md                 # You're reading it
```

## Test Cases

### What Gets Tested

1. **The Flow: Signup → Login → Logout**
   - User signs up
   - Account gets created
   - User logs in
   - User logs out
   - Checks the dashboard works

2. **Duplicate Signup**
   - Tries to sign up twice with same email
   - Should show error: "User already exists!"

3. **Unregistered User Tries to Login**
   - Uses an email that doesn't exist
   - Should show error: "Invalid credentials!"

4. **Wrong Password Login**
   - Uses correct email but wrong password
   - Should show error: "Invalid credentials!"

### Cross-Browser Testing

Tests run on:
- **Chrome** (Chromium)
- **Firefox**

## Setup

### What You Need

- Node.js (v14 or higher)
- npm


## Starting the Web App

You need to run the web app before the tests can run:

```bash
cd webapp

# Use Python (simple way)
python3 -m http.server 3000

# Or use Node
npx http-server -p 3000
```

Then in another terminal:
```bash
npm test
```

## Running Tests

### Run everything:
```bash
npm test
```

### Run with browser visible (for debugging):
```bash
npm run test:headed
```

### Run on specific browser:
```bash
npm run test:chrome
npm run test:firefox
npm run test:mobile
```

## Test Results

Results go in the `test-results/` folder:
- Screenshots when tests fail
- Videos on retry
- Test reports

To see the HTML report:
```bash
npm run test:report
```

## Configuration

`playwright.config.js` has:
- Base URL: `http://localhost:3000`
- Chrome, Firefox, and Mobile setups
- Screenshots on failure
- Videos on retry
- 10 second timeout for actions


## Best Practices

1. Each test is independent - no shared state
2. Uses timestamps for emails to avoid conflicts
3. Has proper timeouts so tests don't hang
4. Checks error messages actually show up
5. Tests across different browsers
6. Mobile testing for responsive design

## Fixing Common Issues

### "Connection Refused" Errors
- Make sure the web app is running on port 3000
- Check that port 3000 isn't being used by something else

### Tests Are Flaky
- Increase timeout in `playwright.config.js`
- Try using element waits instead of fixed timeouts
- Check if the web app has timing issues

### Browser Won't Install
```bash
npx playwright install chromium
npx playwright install firefox
```
