const mongoose = require("mongoose");


const schemaComment = new mongoose.Schema(
    {
        "comment": String,
        "list" : Number
    }
);


module.exports = mongoose.model("Comment", schemaComment)