const express = require("express");
const userController = require("../controllers/questionsController");
const validator = require("../utlis/validators/questionValidator");

const router = express.Router();

router.route("/")
    .get(userController.getAllQuestions)
    .post(validator.createUserValidator, userController.createQuestion);

router.route("/:id")
    .patch(validator.updateUserValidator, userController.updateQuestion)
    .delete(validator.deleteUserValidator, userController.deleteQuestion);

module.exports = router;