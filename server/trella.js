const mongoose = require("mongoose");


const schemaBoard = new mongoose.Schema(
    {
        "title": String,
        "lists": [],
        "invitee_code" : String,
        "user" : {type : mongoose.Schema.Types.ObjectId, ref : "User"}
    }
);


module.exports = mongoose.model("Board", schemaBoard)