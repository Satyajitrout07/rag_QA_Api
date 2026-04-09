import dotenv from "dotenv";
dotenv.config(); // ✅ MUST BE FIRST

import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    console.log("✅ API KEY:", process.env.OPENAI_API_KEY); // debug

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error(err);
  }
};

startServer();
