const { validationResult } = require("../middlewares/validatorsMiddleware");
const { body, param } = require("express-validator");

const createUserValidator = [
    body("name")
        .notEmpty()
        .withMessage("The question name is required")
        .isLength({ min: 3 })
        .withMessage("The name must be at least 3 characters long")
        .isLength({ max: 50 })
        .withMessage("The name must not exceed 50 characters"),
    validationResult
];

const updateUserValidator = [
    param("id").isMongoId().withMessage("Invalid ID"),
    validationResult
];

const deleteUserValidator = [
    param("id").isMongoId().withMessage("Invalid ID"),
    validationResult
];

module.exports = { createUserValidator, updateUserValidator, deleteUserValidator };