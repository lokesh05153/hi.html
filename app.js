const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/quizapp")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const QuestionSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: String
});

const Question = mongoose.model("Question", QuestionSchema);

// API – get questions
app.get("/api/quiz", async (req, res) => {
  const questions = await Question.find();
  res.json(questions);
});

// API – add sample question (run once)
app.post("/api/add", async (req, res) => {
  const q = new Question(req.body);
  await q.save();
  res.send("Question Added");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});