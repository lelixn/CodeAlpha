const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
{
    title:{
        type:String,
        required:true,
    },

    description:{
        type:String,
        required:true,
    },

    category:{
        type:String,
        required:true,
    },

    venue:{
        type:String,
        required:true,
    },

    date:{
        type:Date,
        required:true,
    },

    seats:{
        type:Number,
        required:true,
    },

    image:{
        type:String,
        default:"",
    },

    organizer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    }
},
{
    timestamps:true,
});

module.exports = mongoose.model("Event",eventSchema);