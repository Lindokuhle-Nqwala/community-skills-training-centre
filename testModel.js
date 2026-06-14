// testModel.js
// Manual tests for Course model business logic
// Run with: node testModel.js

// ============================================================
// Helper — prints pass or fail for each test
// ============================================================
function test(description, actual, expected) {
    if (actual === expected) {
        console.log(`  PASS  ${description}`);
    } else {
        console.log(`  FAIL  ${description}`);
        console.log(`         Expected: ${expected}`);
        console.log(`         Actual:   ${actual}`);
    }
}

// ============================================================
// The validation logic being tested
// (copied from the controller so we can test it in isolation)
// ============================================================
function validate(name, fee, description) {
    const errors = [];

    if (!name || name.trim() === "") {
        errors.push("Course name is required");
    }

    if (!fee || isNaN(fee) || fee <= 0) {
        errors.push("Fee must be a valid number greater than 0");
    }

    if (!description || description.trim() === "") {
        errors.push("Description is required");
    }

    return errors;
}

// ============================================================
// The discount calculation being tested
// ============================================================
function getDiscountedFee(fee, discountPercentage) {
    return fee - (fee * discountPercentage / 100);
}


// ============================================================
// TESTS — Validation
// ============================================================
console.log("\nValidation Tests");
console.log("----------------");

// Test 1 — Valid data should return no errors
const errors1 = validate("Web Development", 500, "Learn HTML and CSS");
test("Valid data returns 0 errors", errors1.length, 0);

// Test 2 — Empty name should return 1 error
const errors2 = validate("", 500, "Learn HTML and CSS");
test("Empty name returns an error", errors2.includes("Course name is required"), true);

// Test 3 — Whitespace-only name should also fail
const errors3 = validate("   ", 500, "Learn HTML and CSS");
test("Whitespace-only name returns an error", errors3.includes("Course name is required"), true);

// Test 4 — Fee of 0 should fail
const errors4 = validate("Web Development", 0, "Learn HTML and CSS");
test("Fee of 0 returns an error", errors4.includes("Fee must be a valid number greater than 0"), true);

// Test 5 — Negative fee should fail
const errors5 = validate("Web Development", -100, "Learn HTML and CSS");
test("Negative fee returns an error", errors5.includes("Fee must be a valid number greater than 0"), true);

// Test 6 — NaN fee should fail
const errors6 = validate("Web Development", NaN, "Learn HTML and CSS");
test("NaN fee returns an error", errors6.includes("Fee must be a valid number greater than 0"), true);

// Test 7 — Empty description should fail
const errors7 = validate("Web Development", 500, "");
test("Empty description returns an error", errors7.includes("Description is required"), true);

// Test 8 — All fields empty should return 3 errors
const errors8 = validate("", 0, "");
test("All fields empty returns 3 errors", errors8.length, 3);


// ============================================================
// TESTS — Discount calculation
// ============================================================
console.log("\nDiscount Calculation Tests");
console.log("--------------------------");

// Test 9 — 10% off 500 should be 450
test("10% off R500 = R450", getDiscountedFee(500, 10), 450);

// Test 10 — 25% off 200 should be 150
test("25% off R200 = R150", getDiscountedFee(200, 25), 150);

// Test 11 — 0% discount should return original fee
test("0% off R300 = R300", getDiscountedFee(300, 0), 300);

// Test 12 — 100% discount should return 0
test("100% off R400 = R0", getDiscountedFee(400, 100), 0);

console.log("\nDone.\n");