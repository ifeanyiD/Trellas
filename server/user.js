const mongoose = require("mongoose");

const user = new mongoose.Schema(
    {
        "user": String,
        "pwd": {type : String},
        "email" : String,
        "board" : [{type : mongoose.Schema.Types.ObjectId, ref : "Board"}]
    }
);


module.exports = mongoose.model("User", user)