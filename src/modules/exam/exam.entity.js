const EntitySchema = require("typeorm").EntitySchema;
require("reflect-metadata");
module.exports = new EntitySchema({
  name: "Exam",
  tableName: "exams",
  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },
    name: {
      type: String,
      nullable: false,
      unique: true,
      length: 100,
    },
    total_no_of_questions: {
      type: Number,
      nullable: false,
      min: 1,
    },
    no_of_questions: {
      type: Number,
      nullable: false,
      min: 1,
    },
    passing_percentage: {
      type: Number,
      nullable: false,
      min: 0,
      max: 100,
    },
    start_date: {
      type: Date,
      nullable: false,
      default: () => "CURRENT_TIMESTAMP",
    },
    status: {
      type: String,
      nullable: false,
      default: "draft", //add enums over there
    },
  },
});
    