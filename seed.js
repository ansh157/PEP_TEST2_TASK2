const mongoose = require("mongoose");
const Story = require("./story.model.js");
const dotenv = require("dotenv");

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Story.insertMany([
      { content: "Once upon a time, there was a small wooden box hidden in an old attic." },
      { content: "The box had a tiny lock and a note attached to it." },
      { content: "The note said, 'Do not open before midnight.'" },
      { content: "A curious boy named Aarav found the box while cleaning the attic." },
      { content: "He tried shaking it, but it made no sound." },
      { content: "He wondered what secret it was hiding." },
      { content: "Hours passed slowly as he kept staring at the clock." },
      { content: "Finally, midnight arrived." },
      { content: "With trembling hands, Aarav opened the box." },
      { content: "Inside, he found a letter written by his grandfather." },
      { content: "The letter said, 'The real treasure was your patience.'" },
      { content: "Aarav smiled, realizing some secrets are worth waiting for." }
    ]);

    console.log("Data inserted");
    process.exit();

  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedData();
