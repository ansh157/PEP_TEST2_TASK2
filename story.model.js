const mongoose = require("mongoose");

const storySchema = new mongoose.Schema({
    content : String,
})

const Story = mongoose.model("Story", storySchema);

module.exports = Story;