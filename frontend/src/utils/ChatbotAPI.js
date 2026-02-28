const sendMessageToBot = async (message) => {
  try {
    const response = await fetch('http://localhost:5000/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();
    return data.reply;
  } catch (err) {
    console.error("Chatbot API Error:", err);
    return "⚠️ Failed to communicate with AI.";
  }
};

export default sendMessageToBot;
