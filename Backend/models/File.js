const mongoose = require("mongoose");
const fileSchema = new mongoose.Schema({
  filename:String,
    fileUrl: String,
    filesize: Number,
})

module.exports = mongoose.model("File", fileSchema);