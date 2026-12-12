import { useState, useContext, useRef, useEffect } from "react";
import { WeatherContext } from "../context/WeatherContext";
import { getAIResponse } from "../utils/aiAssistant";

function Assistant() {
  const { weather } = useContext(WeatherContext);

  const chatEndRef = useRef(null);

  const [message, setMessage] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hello! I'm CityTwin AI. Ask me anything about the weather or your city.",
    },
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, typing]);

  const handleSend = (question = message) => {
    if (!question.trim() || typing) return;

    const userMessage = {
      sender: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setTyping(true);

    const history = [...messages, userMessage];

    setMessage("");

    setTimeout(() => {
      const aiReply = {
        sender: "ai",
        text: getAIResponse(question, weather, history),
      };

      setTyping(false);

      setMessages((prev) => [...prev, aiReply]);
    }, 1200);
  };

  

  return (
    <div className="min-h-screen bg-slate-950 text-white flex justify-center p-10">

      <div className="w-full max-w-4xl bg-slate-900 rounded-2xl shadow-2xl flex flex-col">

        {/* Header */}

        <div className="p-6 border-b border-slate-700">

          <h1 className="text-3xl font-bold text-cyan-400">
            🤖 CityTwin AI Assistant
          </h1>

          <p className="text-slate-400 mt-2">
            Ask questions about your city's weather and receive smart recommendations.
          </p>

        </div>

        {/* Chat */}

        <div className="flex-1 p-6 space-y-4 overflow-y-auto h-[500px]">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`flex items-end gap-3 ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              {msg.sender === "ai" && (
                <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-xl">
                  🤖
                </div>
              )}

              <div
                className={`max-w-[75%] px-5 py-4 rounded-3xl shadow-lg whitespace-pre-line ${
                  msg.sender === "user"
                    ? "bg-cyan-500 text-white rounded-br-md"
                    : "bg-slate-800 text-slate-100 rounded-bl-md"
                }`}
              >
                {msg.text}
              </div>

              {msg.sender === "user" && (
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xl">
                  👤
                </div>
              )}

            </div>

          ))}

          {/* Typing Animation */}

          {typing && (
            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
                🤖
              </div>

              <div className="bg-slate-800 px-5 py-3 rounded-3xl">

                <div className="flex items-center gap-2">

                  <span className="text-slate-300">
                    CityTwin AI is typing
                  </span>

                  <div className="flex gap-1">

                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>

                    <div
                      className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>

                    <div
                      className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>

                  </div>

                </div>

              </div>

            </div>
          )}

          <div ref={chatEndRef}></div>

        </div>

        

        <div className="p-5 border-t border-slate-700 flex gap-4">

          <input
            type="text"
            placeholder="Ask something..."
            className="flex-1 rounded-xl bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-cyan-500"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
          />

          <button
            onClick={() => handleSend()}
            disabled={typing}
            className="bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed px-8 rounded-xl font-semibold transition"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default Assistant;