import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const client = new MongoClient(process.env.MONGO_URL);
let collection;

async function startDB() {
  await client.connect();
  const db = client.db("testdb");
  collection = db.collection("names");
  console.log("MongoDB connected");
}
startDB();

app.post("/add", async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "Name is required" });

  await collection.insertOne({ name });
  res.json({ message: "Name added!" });
});

app.get("/all", async (req, res) => {
  const names = await collection.find({}).toArray();
  res.json(names);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
