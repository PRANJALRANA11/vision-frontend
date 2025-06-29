"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function StreamWithTranscripts() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [frameSrc, setFrameSrc] = useState(null);
  const scrollRef = useRef(null);
  const ws = useRef(null);

  useEffect(() => {
    ws.current = new WebSocket("ws://localhost:8000/ws/stream");

    ws.current.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        console.log("Received:", msg);
        if (msg.type === "frame") {
          setFrameSrc(`data:image/jpeg;base64,${msg.data}`);
        } else if (msg.type === "ai" || msg.type === "user") {
          setMessages((prev) => [
            ...prev,
            {
              type: msg.type,
              text: msg.data,
              time: new Date().toLocaleTimeString(),
            },
          ]);
        }
      } catch (err) {
        console.error("Error parsing message:", err);
      }
    };

    ws.current.onerror = (err) => console.error("WebSocket error:", err);
    ws.current.onclose = () => console.log("WebSocket closed");

    return () => {
      ws.current?.close();
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getAvatar = (type) =>
    type === "ai"
      ? "https://i.ibb.co/ZmFHZ1Z/ai-avatar.png"
      : "https://i.ibb.co/SxXz2qX/user-avatar.png";

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Streamed Video Feed */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="w-full h-[800px] bg-black flex items-center justify-center">
            {frameSrc ? (
              <img
                src={frameSrc}
                alt="Live stream"
                className="w-full h-full object-cover"
              />
            ) : (
              <p className="text-white text-xl">Waiting for video stream...</p>
            )}
          </div>
        </div>

        {/* Transcript Panel */}
        <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col h-[800px]">
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">
            Live Transcript
          </h2>
          <div
            className="flex-1 overflow-y-auto pr-2 space-y-4"
            ref={scrollRef}
          >
            <AnimatePresence>
              {messages.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex items-start gap-3 ${
                    item.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {item.type === "ai" && (
                    <img
                      src={getAvatar(item.type)}
                      alt="AI Avatar"
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                  <div
                    className={`p-3 rounded-xl shadow-sm max-w-[80%] ${
                      item.type === "ai"
                        ? "bg-blue-100 text-blue-900"
                        : "bg-green-100 text-green-900"
                    }`}
                  >
                    <p className="text-sm">{item.text}</p>
                    <p className="text-[10px] text-gray-500 text-right mt-1">
                      {item.time}
                    </p>
                  </div>
                  {item.type === "user" && (
                    <img
                      src={getAvatar(item.type)}
                      alt="User Avatar"
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                </motion.div>
              ))}
              {loading && (
                <motion.div
                  className="flex items-center gap-3 text-sm text-gray-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <img
                    src={getAvatar("ai")}
                    alt="AI Avatar"
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex items-center space-x-1 bg-blue-100 rounded-full px-4 py-2">
                    <span className="animate-bounce delay-0">.</span>
                    <span className="animate-bounce delay-200">.</span>
                    <span className="animate-bounce delay-400">.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
