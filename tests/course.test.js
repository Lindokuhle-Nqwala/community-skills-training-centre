// tests/course.test.js
// Unit tests for Course model business logic
// Run with: npm test

// ============================================================
// The logic being tested
// (extracted from the model so Jest does not need the database)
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

function getDiscountedFee(fee, discountPercentage) {
    return fee - (fee * discountPercentage / 100);
}


// ============================================================
// Validation tests
// ============================================================
describe("Course validate()", () => {

    test("returns no errors when all fields are valid", () => {
        const errors = validate("Web Development", 500, "Learn HTML and CSS");
        expect(errors.length).toBe(0);
    });

    test("returns an error when name is empty", () => {
        const errors = validate("", 500, "Learn HTML and CSS");
        expect(errors).toContain("Course name is required");
    });

    test("returns an error when name is whitespace only", () => {
        const errors = validate("   ", 500, "Learn HTML and CSS");
        expect(errors).toContain("Course name is required");
    });

    test("returns an error when fee is zero", () => {
        const errors = validate("Web Development", 0, "Learn HTML and CSS");
        expect(errors).toContain("Fee must be a valid number greater than 0");
    });

    test("returns an error when fee is negative", () => {
        const errors = validate("Web Development", -100, "Learn HTML and CSS");
        expect(errors).toContain("Fee must be a valid number greater than 0");
    });

    test("returns an error when fee is NaN", () => {
        const errors = validate("Web Development", NaN, "Learn HTML and CSS");
        expect(errors).toContain("Fee must be a valid number greater than 0");
    });

    test("returns an error when description is empty", () => {
        const errors = validate("Web Development", 500, "");
        expect(errors).toContain("Description is required");
    });

    test("returns an error when description is whitespace only", () => {
        const errors = validate("Web Development", 500, "   ");
        expect(errors).toContain("Description is required");
    });

    test("returns 3 errors when all fields are empty", () => {
        const errors = validate("", 0, "");
        expect(errors.length).toBe(3);
    });

});


// ============================================================
// Discount calculation tests
// ============================================================
describe("Course getDiscountedFee()", () => {

    test("applies a 10% discount to R500 correctly", () => {
        expect(getDiscountedFee(500, 10)).toBe(450);
    });

    test("applies a 25% discount to R200 correctly", () => {
        expect(getDiscountedFee(200, 25)).toBe(150);
    });

    test("returns the original fee when discount is 0%", () => {
        expect(getDiscountedFee(300, 0)).toBe(300);
    });

    test("returns 0 when discount is 100%", () => {
        expect(getDiscountedFee(400, 100)).toBe(0);
    });

    test("applies a 50% discount to R1000 correctly", () => {
        expect(getDiscountedFee(1000, 50)).toBe(500);
    });

});