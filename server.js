const express = require("express");
const cors = require("cors");
const connectDB = require("./db.js");
const dotenv = require("dotenv");
const Story = require("./story.model.js");
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// lets print the db story in console
// const printStories = async ()=>{
//     try {
//         const stories = await Story.find();
//         console.log(stories, stories.length);
//     }catch(error){
//         console.log(error);
//     }
// }

// printStories();

app.get("/story/:id", async (req, res)=>{
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).json({content: "Invalid ID"});
    }

    try {
        const story = await Story.find();
        if(!story){
            return res.status(404).json({content: "Story not found"});
        }
        if(id < 0){
            return res.status(400).json({content: "No story found."});
        }
        if(id >= story.length){
            return res.status(400).json({content: "Story completed. No more story to show."});
        }
        return res.status(200).json(story[id]);
    } catch(error){
        console.log(error);
        res.status(500).json({content: "Error fetching story"});
    }
})




app.listen(3000, ()=>{
    console.log("App lsitening on port 3000");
})