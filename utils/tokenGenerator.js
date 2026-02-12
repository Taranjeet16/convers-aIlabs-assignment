const crypto = require("crypto");
const { getSecretFromDB } = require("./mockDb");

const generateToken = async (email) => {
  try {
    const secret = await getSecretFromDB();

    if (!secret) {
      throw new Error("Secret not found");
    }

    return crypto
      .createHmac("sha256", secret)
      .update(email)
      .digest("base64");
  } catch (error) {
    console.error("Token generation error:", error.message);
    throw error; // 🔥 VERY IMPORTANT: re-throw error
  }
};

module.exports = { generateToken };
