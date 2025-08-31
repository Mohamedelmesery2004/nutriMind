const mongoose = require("mongoose");

const questionsSchema = new mongoose.Schema(
    {
        name:{
            type : String,
            unique: true,
            required : [true , "The name of questions is required"],
            minLength :[3 , "The name is too small"],
            maxLength :[70 , "The name is too big"]
        },
        question:{
            type:String,
            required : [true , "The title of questions is required"],
            minLength :[3 , "The title name is too small"],
            maxLength :[70 , "The title name is too big"]
        }

    }
    ,
    {
        timestamps:true
    }
)

module.exports = mongoose.model("Questions",questionsSchema);