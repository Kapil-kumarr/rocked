const { body } = require("express-validator");
const examValidationRules = [
  body("name").notEmpty().withMessage("Name is required"),
  body("total_no_of_questions")
    .isInt({ min: 1 })
    .withMessage("Total number of questions must be at least 1"),
  body("no_of_questions")
    .isInt({ min: 1 })
    .withMessage("Number of questions must be at least 1"),
  body("passing_percentage")
    .isInt({ min: 0, max: 100 })
    .withMessage("Passing percentage must be between 0 and 100"),
  body("start_date")
    .isISO8601()
    .toDate()
    .withMessage("Start date must be a valid date"),
  body("status")
    .isIn(["draft", "published", "archived"])
    .withMessage("Status must be one of draft, published, or archived"),
];

module.exports = {
  examValidationRules,
};
