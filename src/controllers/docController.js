import Doc from "../models/doc.js";

export const getDocs = async (req, res) => {
  const docs = await Doc.find();
  res.json(docs);
};
