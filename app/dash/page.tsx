"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StreamMessage = {
  type: "ai" | "user";
  text: string;
  time: string;
};

type StreamEvent =
  | {
      type: "frame";
      data: string;
    }
  | {
      type: "ai" | "user";
      data: string;
    };

export default function StreamWithTranscripts() {
  const [messages, setMessages] = useState<StreamMessage[]>([]);
  const [frameSrc, setFrameSrc] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    ws.current = new WebSocket("ws://localhost:8000/ws/stream");

    ws.current.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data) as StreamEvent;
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

  return (
    <div className="min-h-screen bg-muted p-6">
      <div className="mx-auto grid max-w-[96rem] grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Streamed Video Feed */}
        <Card className="overflow-hidden p-0 shadow-md lg:col-span-2">
          <CardContent className="p-0">
            <div className="flex h-[800px] w-full items-center justify-center bg-black">
              {frameSrc ? (
                // eslint-disable-next-line @next/next/no-img-element -- Native img is intentional for rapidly updated data URL frames.
                <img
                  src={frameSrc}
                  alt="Live stream"
                  className="h-full w-full object-cover"
                />
              ) : (
                <p className="text-xl text-white">
                  Waiting for video stream...
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Transcript Panel */}
        <Card className="flex h-[800px] gap-0 p-0 shadow-md">
          <CardHeader className="border-b px-4 py-4">
            <CardTitle className="text-xl">Live Transcript</CardTitle>
          </CardHeader>
          <div
            className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 pr-2"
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
                  className={cn(
                    "flex items-start gap-3",
                    item.type === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  {item.type === "ai" && (
                    <TranscriptAvatar
                      label="AI"
                      className="bg-blue-600 text-white"
                    />
                  )}
                  <div
                    className={`max-w-[80%] rounded-xl p-3 shadow-sm ${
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
                    <TranscriptAvatar
                      label="You"
                      className="bg-green-600 text-white"
                    />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </div>
  );
}

function TranscriptAvatar({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <Avatar aria-label={`${label} avatar`} role="img">
      <AvatarFallback className={className}>{label}</AvatarFallback>
    </Avatar>
  );
}
