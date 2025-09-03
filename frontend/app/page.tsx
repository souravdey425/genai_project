"use client";

import { useState } from "react";

interface Message {
  role: "user" | "bot";
  text: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: input }),
    });

    const data = await res.json();
    const botMessage: Message = { role: "bot", text: data.answer };
    setMessages((prev) => [...prev, botMessage]);
  };

  return (
    <div
      className="flex flex-col h-screen"
      style={{
        backgroundImage: "url('/chat-bg.jpg')", // Put chat-bg.jpg in /public
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Chat Window */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 backdrop-blur-sm">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div className="flex items-end space-x-2 max-w-md">
              {/* Bot Avatar */}
              {/* {msg.role === "bot" && (
                <img
                  src="/bot.png"
                  alt="Bot"
                  className="w-[3rem] h-[3rem] rounded-full  shadow-md"
                />
              )} */}

              {/* Message Bubble */}
              {/* <div
                className={`px-4 py-3 rounded-2xl shadow-lg ${
                  msg.role === "user"
                    ? "bg-green-600 text-white rounded-br-none"
                    : "bg-white text-gray-900 border border-gray-200 rounded-bl-none"
                }`}
              >
                <p className="whitespace-pre-line text-sm">{msg.text}</p>
              </div> */}



{/* Bot message */}
{msg.role === "bot" && (
  <div className="flex items-start pl-[20px] gap-[12px]">
    <img
      src="/bot.png"
      alt="Bot"
      className="w-[3rem] h-[3rem] rounded-full shadow-md"
    />
    <div className="px-4 py-3 rounded-2xl shadow-lg bg-white text-gray-900 rounded-bl-none">
      <p className="whitespace-pre-line text-[18px]">{msg.text}</p>
    </div>
  </div>
)}

{/* User message */}
{msg.role === "user" && (
  <div className="flex items-start pr-[20px]">
    <div
      className="px-4 py-3 rounded-2xl shadow-lg bg-green-600 text-white rounded-br-none"
    >
      <p className="whitespace-pre-line text-[18px]">{msg.text}</p>
    </div>
  </div>
)}

              {/* User Avatar */}
              {msg.role === "user" && (
                <img
                  src="/user.png"
                  alt="User"
                  className="w-[3rem] h-[3rem] rounded-full shadow-md"
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input Box */}
      {/* <div className="max-w-sm space-y-3 flex p-4 mx-auto w-full ">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="py-2 px-3 block w-[50rem] h-[40px] border-gray-200 rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
          placeholder="Ask me anything..."
        />
        <button
          onClick={sendMessage}
          className="bg-green-600 text-white px-4 py-5 rounded-xl shadow hover:bg-green-700"
        >
          Send
        </button>
      </div>
    </div> */}

    {/* Input Box */}
<div className="w-[60rem] h-[70px] bottom-0 left-0 px-4 py-3 mx-auto  bg-white">
  <div className="max-w-3xl  mx-auto flex items-center gap-[10px]">
    <input
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      className="placeholder:text-[20px] flex-1 h-[50px] pl-[3rem] rounded-full border border-gray-300 bg-gray-50 text-[20px] shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      placeholder="Ask me anything..."
    />
    <button
      onClick={sendMessage}
      className="h-[50px] w-[5rem] px-6 rounded-full bg-green-600 text-white font-medium shadow hover:bg-green-700 transition"
    >
      Send
    </button>
  </div>
</div>
</div>
  );
}
