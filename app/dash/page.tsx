"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type StreamMessage = {
  type: "ai" | "user";
  text: string;
  time: string;
};

const TARGET_SYSTEMS = [
  {
    id: "tasks",
    label: "Tasks",
    description: "Action items and follow-ups",
  },
  {
    id: "notes",
    label: "Notes",
    description: "Captured observations and context",
  },
  {
    id: "calendar",
    label: "Calendar",
    description: "Events and scheduled reminders",
  },
  {
    id: "contacts",
    label: "Contacts",
    description: "People and organizations",
  },
] as const;

type TargetSystemId = (typeof TARGET_SYSTEMS)[number]["id"];

const DEFAULT_TARGET_SYSTEM_ID: TargetSystemId = "tasks";
const STREAM_WS_URL =
  process.env.NEXT_PUBLIC_STREAM_WS_URL ?? "ws://localhost:8000/ws/stream";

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
  const [selectedTargetSystem, setSelectedTargetSystem] =
    useState<TargetSystemId>(DEFAULT_TARGET_SYSTEM_ID);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const ws = useRef<WebSocket | null>(null);
  const selectedTargetSystemDetails =
    TARGET_SYSTEMS.find((system) => system.id === selectedTargetSystem) ??
    TARGET_SYSTEMS[0];

  useEffect(() => {
    ws.current = new WebSocket(buildStreamWebSocketUrl(selectedTargetSystem));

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
  }, [selectedTargetSystem]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Streamed Video Feed */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="w-full h-[800px] bg-black flex items-center justify-center">
            {frameSrc ? (
              // eslint-disable-next-line @next/next/no-img-element -- Native img is intentional for rapidly updated data URL frames.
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
          <div className="mb-4 border-b pb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Live Transcript</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Adding to {selectedTargetSystemDetails.label}
                </p>
              </div>

              <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                Target System
                <select
                  aria-label="Target system for adding to actions"
                  className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  value={selectedTargetSystem}
                  onChange={(event) =>
                    setSelectedTargetSystem(
                      event.target.value as TargetSystemId,
                    )
                  }
                >
                  {TARGET_SYSTEMS.map((system) => (
                    <option key={system.id} value={system.id}>
                      {system.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="mt-3 rounded-md bg-gray-50 px-3 py-2 text-xs text-gray-600">
              {selectedTargetSystemDetails.description}
            </p>
          </div>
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
                    <Avatar label="AI" className="bg-blue-600 text-white" />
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
                    <Avatar label="You" className="bg-green-600 text-white" />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function buildStreamWebSocketUrl(targetSystem: TargetSystemId) {
  const baseUrl =
    typeof window === "undefined" ? "http://localhost" : window.location.href;
  const streamUrl = new URL(STREAM_WS_URL, baseUrl);

  if (streamUrl.protocol === "http:") {
    streamUrl.protocol = "ws:";
  }

  if (streamUrl.protocol === "https:") {
    streamUrl.protocol = "wss:";
  }

  streamUrl.searchParams.set("target_system", targetSystem);

  return streamUrl.toString();
}

function Avatar({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <div
      aria-label={`${label} avatar`}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${className}`}
      role="img"
    >
      {label}
    </div>
  );
}
