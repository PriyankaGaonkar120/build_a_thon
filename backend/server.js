import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/spotifyClone")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Song Schema
const songSchema = new mongoose.Schema({
  title: String,
  artist: String,
  url: String
});

const Song = mongoose.model("Song", songSchema);

// Routes
app.get("/songs", async (req, res) => {
  const songs = await Song.find();
  res.json(songs);
});

app.post("/songs", async (req, res) => {
  const { title, artist, url } = req.body;
  const song = new Song({ title, artist, url });
  await song.save();
  res.json(song);
});

app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});
