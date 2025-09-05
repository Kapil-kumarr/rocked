const router = require("express").Router();
const { examValidationRules } = require("../../middlewares/validateExam");
const { validate } = require("../../middlewares/validate");
const ExamController = require("./exam.controller");
const logger = require("../../common/logger");
router.get("/", (req, res) => {
  ExamController.getAllExams(req, res);
});
router.get("/filter", (req, res) => {
  ExamController.getExamByCustomFilter(req, res);
});
router.get("/:id", (req, res) => {
  ExamController.getExamById(req, res);
});

router.post("/create", examValidationRules, validate, (req, res) => {
  ExamController.createExam(req, res);
});

module.exports = router;
