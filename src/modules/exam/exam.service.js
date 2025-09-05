const AppDataSource = require("../../config/data-source");
const logger = require("../../common/logger");
const { QueryBuilder } = require("typeorm");
class ExamService {
  constructor() {
    this.Exam = AppDataSource.getRepository("Exam");
  }

  async getAllExams() {
    try {
      logger.info("Fetching all exams from database");
      const exams = await this.Exam.find();
      return exams;
    } catch (error) {
      logger.error("Error fetching exams", error);
      throw new Error("Could not fetch exams");
    }
  }

  async getExamById(id) {
    try {
      logger.info(`Fetching exam with id: ${id}`);
      const exam = await this.Exam.findOneBy({ id: parseInt(id) });
      return exam;
    } catch (error) {
      logger.error("Error fetching exam by id", error);
      throw new Error("Could not fetch exam");
    }
  }

  async createExam(examData) {
    const {
      name,
      total_no_of_questions,
      no_of_questions,
      passing_percentage,
      start_date,
      status,
    } = examData;
    try {
      logger.info(`Creating a new exam with name: ${name}`);
      const exam = await this.Exam.create({
        name,
        total_no_of_questions,
        no_of_questions,
        passing_percentage,
        start_date,
        status,
      });
      return await this.Exam.save(exam);
    } catch (error) {
      logger.error("Error creating exam in service", error);
      throw new Error("Could not create exam");
    }
  }

  async getExamByCustomFilter(filter) {
    try {
      const { name, status, no_of_questions } = filter;
      const where = {};
      if (name) where.name = name;
      if (status) where.status = status;
      if (no_of_questions) where.no_of_questions = no_of_questions;
      console.log(where);
      //   const exams = await this.Exam.findAll({ where });
      //   return exams;
    } catch (error) {
      logger.error("Error while fetching exams", error);
      throw new Error("Could not fetch exam");
    }
  }
}

module.exports = new ExamService();
