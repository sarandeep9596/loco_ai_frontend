export async function chatWithAI(userMessage) {
  try {
   const proxy = "https://api.allorigins.win/raw?url=";
const targetURL = "https://locoaiv3.onrender.com/api/chat";
const response = await fetch(proxy + targetURL, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "deepseek-ai/DeepSeek-R1-Distill-Llama-70B-free",
    messages: [{ role: "user", content: userMessage }],
    temperature: 0.7,
    top_p: 1.0,
    max_tokens: 4096,
    system_prompt:
      "Your name is Loco AI and you are a helpful AI assistant especially for Product Designers.",
  }),
});

  } catch (error) {
    console.error("Error in chatWithAI:", error);
    return "Sorry, something went wrong. Please try again later.";
  }
}
