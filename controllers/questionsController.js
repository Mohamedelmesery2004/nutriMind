const question = require("../models/questionsModel")
const asyncHandeler = require("express-async-handler");
const apiError = require("../utlis/apiError");

const getAllQuestions = asyncHandeler (async(req,res)=>{
    const limit = parseInt(req.query.limit) || 10;
    const page = parseInt(req.query.page) || 1;
    const skip = (page - 1) * limit;

    const questions = await question.find({}).limit(limit).skip(skip);
    res.status(200).json({
        result: questions.length,
        questions: questions
    });

});


const createQuestion = asyncHandeler(async(req,res,next)=>{
    const {name} = req.body;
    if(!name)
    {
        return next(new apiError("Question name is required", 400))
    }
    const question = await question.findOne({name})
    if(question)
    {
        return next(new apiError("the name of question already exit",400)); 

    }

    const newQuestion = await question.create({name})
    res.status(200).json(newQuestion)

})

const updateQuestion = asyncHandeler(async(req,res,next)=>
{
    const {id} = req.params;
    const {name} = req.body;
    const updatedQuestion = await question.findByIdAndUpdate(id,{name:name},{new :true})
    if(!updatedQuestion)
    {
        return next(new apiError("the name of question doesn't found",404)); 
    }
    res.status(200).json(updatedQuestion);
    
}
)

const deleteQuestion = asyncHandeler(async (req,res,next)=>
{
    const {id} = req.params;
    
    const deletedQuestion = await question.findByIdAndDelete(id)
    if(!deletedQuestion)
    {
        return next(new apiError("the name of question doesn't exit",400)); 
    }
    res.status(200).json(deletedQuestion);
})

module.exports = 
{
getAllQuestions,createQuestion,updateQuestion,deleteQuestion
}