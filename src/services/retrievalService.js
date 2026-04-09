import Doc from "../models/doc.js";

export const getRelevantDocs = async (question) => {
  return await Doc.find({
    $text: { $search: question },
  }).limit(3);
};
