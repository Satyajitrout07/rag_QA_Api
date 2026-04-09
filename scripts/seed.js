import mongoose from "mongoose";
import dotenv from "dotenv";
import Doc from "../src/models/doc.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Doc.deleteMany();

await Doc.insertMany([
  { title: "Refund Policy", content: "Refund in 5-7 days", tags: ["refund"] },
  {
    title: "Shipping Policy",
    content: "Delivery in 3-5 days",
    tags: ["shipping"],
  },
  {
    title: "Cancellation",
    content: "Cancel within 24 hours",
    tags: ["cancel"],
  },
  { title: "Support", content: "Email support available", tags: ["support"] },
  { title: "Payment", content: "UPI and cards accepted", tags: ["payment"] },
]);

console.log("Seeded");
process.exit();
