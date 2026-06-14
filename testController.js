// testController.js
// Tests the createCourse controller action logic in isolation
// Run with: node testController.js

// ============================================================
// Helper — prints pass or fail for each test
// ============================================================
let passed = 0;
let failed = 0;

function test(description, actual, expected) {
    if (actual === expected) {
        console.log(`  PASS  ${description}`);
        passed++;
    } else {
        console.log(`  FAIL  ${description}`);
        console.log(`         Expected: ${expected}`);
        console.log(`         Actual:   ${actual}`);
        failed++;
    }
}

// ============================================================
// Simulated controller logic
// (mirrors exactly what createCourse does in courseController.js)
// ============================================================
function simulateCreateCourse(body) {
    const { name, fee, description } = body;

    const errors = [];
    if (!name || name.trim() === "") errors.push("Course name is required");
    if (!fee || isNaN(fee) || fee <= 0) errors.push("Fee must be a valid number greater than 0");
    if (!description || description.trim() === "") errors.push("Description is required");

    if (errors.length > 0) {
        // Controller would re-render courseForm with errors and oldInput
        return {
            view: "courseForm",
            data: { errors, oldInput: body, title: "Add New Course" }
        };
    }

    // Controller would save to DB and render courseSuccess
    return {
        view: "courseSuccess",
        data: {
            course: { name, fee: parseFloat(fee), description },
            title: "Course Created"
        }
    };
}


// ============================================================
// TESTS — Valid input
// ============================================================
console.log("\nValid Input Tests");
console.log("-----------------");

const validResult = simulateCreateCourse({
    name: "Web Development",
    fee: "500",
    description: "Learn HTML, CSS and JavaScript"
});

test("Valid input renders courseSuccess", validResult.view, "courseSuccess");
test("Success view receives the course name", validResult.data.course.name, "Web Development");
test("Fee is parsed as a float", validResult.data.course.fee, 500);
test("Success view has correct title", validResult.data.title, "Course Created");


// ============================================================
// TESTS — Missing name
// ============================================================
console.log("\nMissing Name Tests");
console.log("------------------");

const missingName = simulateCreateCourse({
    name: "",
    fee: "500",
    description: "Learn HTML and CSS"
});

test("Missing name renders courseForm", missingName.view, "courseForm");
test("Missing name returns an error", missingName.data.errors.includes("Course name is required"), true);
test("oldInput fee is preserved", missingName.data.oldInput.fee, "500");
test("oldInput description is preserved", missingName.data.oldInput.description, "Learn HTML and CSS");


// ============================================================
// TESTS — Invalid fee
// ============================================================
console.log("\nInvalid Fee Tests");
console.log("-----------------");

const invalidFee = simulateCreateCourse({
    name: "Computer Literacy",
    fee: "abc",
    description: "Basic computer skills"
});

test("Non-numeric fee renders courseForm", invalidFee.view, "courseForm");
test("Non-numeric fee returns an error", invalidFee.data.errors.includes("Fee must be a valid number greater than 0"), true);

const zeroFee = simulateCreateCourse({
    name: "Computer Literacy",
    fee: "0",
    description: "Basic computer skills"
});

test("Zero fee renders courseForm", zeroFee.view, "courseForm");
test("Zero fee returns an error", zeroFee.data.errors.includes("Fee must be a valid number greater than 0"), true);

const negativeFee = simulateCreateCourse({
    name: "Computer Literacy",
    fee: "-100",
    description: "Basic computer skills"
});

test("Negative fee renders courseForm", negativeFee.view, "courseForm");
test("Negative fee returns an error", negativeFee.data.errors.includes("Fee must be a valid number greater than 0"), true);


// ============================================================
// TESTS — Missing description
// ============================================================
console.log("\nMissing Description Tests");
console.log("-------------------------");

const missingDesc = simulateCreateCourse({
    name: "Business Skills",
    fee: "300",
    description: ""
});

test("Missing description renders courseForm", missingDesc.view, "courseForm");
test("Missing description returns an error", missingDesc.data.errors.includes("Description is required"), true);


// ============================================================
// TESTS — All fields empty
// ============================================================
console.log("\nAll Fields Empty Tests");
console.log("----------------------");

const allEmpty = simulateCreateCourse({ name: "", fee: "", description: "" });

test("All empty renders courseForm", allEmpty.view, "courseForm");
test("All empty returns 3 errors", allEmpty.data.errors.length, 3);


// ============================================================
// TESTS — Whitespace only
// ============================================================
console.log("\nWhitespace Only Tests");
console.log("---------------------");

const whitespace = simulateCreateCourse({
    name: "   ",
    fee: "500",
    description: "   "
});

test("Whitespace name renders courseForm", whitespace.view, "courseForm");
test("Whitespace name returns an error", whitespace.data.errors.includes("Course name is required"), true);
test("Whitespace description returns an error", whitespace.data.errors.includes("Description is required"), true);


// ============================================================
// Summary
// ============================================================
console.log("\n----------------------------------------");
console.log(`  Results: ${passed} passed, ${failed} failed`);
console.log("----------------------------------------\n");