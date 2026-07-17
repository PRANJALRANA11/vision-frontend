"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

const panelClassName =
  "overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm";
const dashboardPanelHeight =
  "lg:h-[calc(100vh-3rem)] lg:max-h-[50rem] lg:min-h-[36rem]";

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
    <main className="min-h-screen bg-muted px-4 py-4 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Streamed Video Feed */}
        <section
          aria-label="Live video stream"
          className={cn(panelClassName, dashboardPanelHeight, "lg:col-span-2")}
        >
          <div className="flex aspect-video min-h-[22rem] w-full items-center justify-center bg-black lg:h-full lg:min-h-0">
            {frameSrc ? (
              // eslint-disable-next-line @next/next/no-img-element -- Native img is intentional for rapidly updated data URL frames.
              <img
                src={frameSrc}
                alt="Live stream"
                className="w-full h-full object-cover"
              />
            ) : (
              <p className="px-6 text-center text-lg font-medium text-white sm:text-xl">
                Waiting for video stream...
              </p>
            )}
          </div>
        </section>

        {/* Transcript Panel */}
        <aside
          aria-label="Live transcript"
          className={cn(
            panelClassName,
            dashboardPanelHeight,
            "flex max-h-[32rem] flex-col p-4 lg:max-h-[50rem]",
          )}
        >
          <h2 className="mb-4 border-b pb-2 text-xl font-semibold">
            Live Transcript
          </h2>
          <div
            className="flex-1 space-y-4 overflow-y-auto pr-2"
            ref={scrollRef}
          >
            {messages.length === 0 && (
              <p className="rounded-lg border border-dashed bg-muted/50 px-4 py-6 text-center text-sm text-muted-foreground">
                Waiting for transcript...
              </p>
            )}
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
                    <Avatar label="AI" className="bg-blue-600 text-white" />
                  )}
                  <div
                    className={cn(
                      "max-w-[80%] rounded-lg p-3 shadow-sm",
                      item.type === "ai"
                        ? "bg-blue-100 text-blue-900"
                        : "bg-green-100 text-green-900",
                    )}
                  >
                    <p className="text-sm">{item.text}</p>
                    <p className="mt-1 text-right text-[10px] text-muted-foreground">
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
        </aside>
      </div>
    </main>
  );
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
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
        className,
      )}
      role="img"
    >
      {label}
    </div>
  );
}
