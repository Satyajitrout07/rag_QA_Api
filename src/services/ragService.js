import Doc from "../models/doc.js";

export const getRelevantDocs = async (question) => {
  const docs = await Doc.find();

  // simple keyword matching
  const filtered = docs.filter((doc) =>
    question.toLowerCase().includes(doc.title.toLowerCase()),
  );

  return filtered.length ? filtered : docs.slice(0, 2);
};
