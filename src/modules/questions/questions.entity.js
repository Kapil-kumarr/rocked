const EntitySchema = require("typeorm").EntitySchema;
require("reflect-metadata");
module.exports = new EntitySchema({
    name: "Question",
    tableName: "questions",
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true,
        },
        exam_id: {
            type: Number,
            nullable: false,
        },
        question_title: {
            type: String,
            nullable: false,
        },
        question_type: {
            type: String,
            nullable: false,
            enum: ["singleSelect", "multiselect"],
        },
        correct_answer: {
            type: String,
            nullable: false,
        },
        options: {
            type: "simple-json",
            nullable: false,
        },
    },
})