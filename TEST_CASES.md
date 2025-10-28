# Test Cases

Simple overview of what tests are in here.

## What We're Testing

The auth.spec.js file has tests for signup, login, and logout flows.

## The Tests

### Test 1: The Flow: `Signup → Login → Logout`

**What it does**: Goes through the whole user flow

**Steps**:
1. Go to signup page
2. Enter email and password
3. Submit the form
4. Should see "Account created!"
5. Gets redirected to login page
6. Enter credentials
7. Submit login
8. Should see dashboard with welcome message
9. Logout button should be there
10. Click logout
11. Should see signup option again

**Expected**: Everything works end-to-end


---

### Test 2: Duplicate Email: `should show error for duplicate signup`

**What it does**: Prevents signing up twice with same email

**Steps**:
1. Go to signup
2. Use email: `duplicate@example.com`
3. Enter password
4. Submit
5. Wait a sec
6. Go to signup again
7. Use same email
8. Enter password
9. Submit

**Expected**: Shows "User already exists!"


---

### Test 3: Login with Wrong Email: `should show error for unregistered user login`

**What it does**: Blocks login with email that doesn't exist

**Steps**:
1. Go to login page
2. Enter email that's not in the system
3. Enter any password
4. Submit

**Expected**: Shows "Invalid credentials!"


---

### Test 4: Wrong Password: `should show error for wrong password`

**What it does**: Rejects correct email with wrong password

**Steps**:
1. Create a user first
2. Go to login
3. Use correct email
4. Use wrong password
5. Submit

**Expected**: Shows "Invalid credentials!"


---

## Testing Across Browsers

### Chrome
- Uses Chromium
- Run: `npm run test:chrome`

### Firefox
- Uses Firefox
- Run: `npm run test:firefox`

### Mobile
- Simulates Pixel 5
- Run: `npm run test:mobile`

---



## How to Run Tests

```bash
# Run all types of browser
npm test

# See browser
npm run test:headed

# Open ui
npx playwright test --ui

# Specific browser
npm run test:chrome
npm run test:firefox
npm run test:mobile

# Reports
npm run test:report
```
