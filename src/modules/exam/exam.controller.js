const ExamService = require("./exam.service");
const logger = require("../../common/logger");
const { validateResult } = require("express-validator");
const ApiResponse = require("../../utils/response");
class ExamController {
  async createExam(req, res) {
    try {
      const examData = await ExamService.createExam(req.body);
      const response = ApiResponse.success(
        201,
        "Exam created successfully",
        examData
      );
      res.status(201).json(response);
    } catch (error) {
      logger.error("Error creating exam", error);
      res.status(500).json({
        message: "Error creating exam",
        error: error.message,
      });
    }
  }

  async getExamById(req, res) {
    try {
      const exam = await ExamService.getExamById(req.params.id);
      if (exam) {
        const response = ApiResponse.success(
          200,
          "Exam fetched successfully",
          exam
        );
        res.status(200).json(response);
      } else {
        const response = ApiResponse.error(404, "Exam not found");
        res.status(404).json(response);
      }
    } catch (err) {
      logger.error("Error fetching exam by id", err);
      res.status(500).json({
        message: "Error fetching exam",
        error: err.message,
      });
    }
  }

  async getAllExams(req, res) {
    try {
      const exams = await ExamService.getAllExams();
      const response = ApiResponse.success(
        200,
        "Exams fetched successfully",
        exams
      );
      res.status(200).json(response);
    } catch (error) {
      logger.error("Error fetching exams", error);
      const response = ApiResponse.error(500, "Error fetching exams");
      res.status(500).json(response);
    }
  }

  async getExamByCustomFilter(req, res) {
    try {
      const exams = await ExamService.getExamByCustomFilter(req.params);
      const response = ApiResponse.success(
        200,
        "Exams fetched successfully by custom filter",
        exams
      );
      res.status(200).json(response);
    } catch (error) {
      logger.error("Error fetching exams by custom filter", error);
      const response = ApiResponse.error(
        500,
        "Error fetching exams by custom filter"
      );
      res.status(500).json(response);
    }
  }
}

module.exports = new ExamController();
