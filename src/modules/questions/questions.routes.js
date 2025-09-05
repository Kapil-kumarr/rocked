const router = require("express").Router();
const {
  questionValidationRules,
} = require("../../middlewares/validateQuestion");
const { validate } = require("../../middlewares/validate");
const QuestionController = require("./questions.controller");

router.get("/", (req, res) => {
  QuestionController.getAllQuestions(req, res);
});

router.get("/:id", (req, res) => {
  QuestionController.getQuestionById(req, res);
});

router.post("/create", questionValidationRules, validate, (req, res) => {
  QuestionController.createQuestion(req, res);
});

router.put("/update/:id", questionValidationRules, validate, (req, res) => {
  QuestionController.updateQuestion(req, res);
});

router.delete("/delete/:id", (req, res) => {
  QuestionController.deleteQuestion(req, res);
});

module.exports = router;
