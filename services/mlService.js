import axios from "axios";

const HF_MODEL = "Salesforce/codet5-small";

export const optimizeWithML = async (code) => {
  try {
    const response = await axios.post(
      `https://api-inference.huggingface.co/models/${HF_MODEL}`,
      {
        inputs: "Refactor and optimize this code:\n" + code,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
        },
      }
    );

    return response.data[0]?.generated_text || code;
  } catch (error) {
    console.error("HF API Error:", error.response?.data || error.message);
    return code;
  }
};