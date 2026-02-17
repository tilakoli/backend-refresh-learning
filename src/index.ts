import express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT = 8000;

// Middle ware
app.use(express.json());

// Basic Route

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Hello World" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
