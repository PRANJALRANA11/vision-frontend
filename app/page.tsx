import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Brain,
  Eye,
  MessageSquareText,
  Navigation,
  ShieldCheck,
  Zap,
} from "lucide-react";

const addedCapabilities = [
  {
    title: "Scene summaries",
    description:
      "Turns the live camera feed into concise context about people, objects, text, and obstacles.",
    icon: Eye,
  },
  {
    title: "Guided next steps",
    description:
      "Surfaces navigation prompts and task cues when the assistant detects a useful action.",
    icon: Navigation,
  },
  {
    title: "Private transcript",
    description:
      "Keeps user and AI exchanges visible in one timeline for review during a live session.",
    icon: MessageSquareText,
  },
  {
    title: "Consent controls",
    description:
      "Defines privacy-first capture boundaries before vision data is streamed or retained.",
    icon: ShieldCheck,
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]"></div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-lg flex items-center justify-center">
              <Eye className="w-5 h-5 text-black" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Vision AI
            </h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[90vh] px-6">
        <div className="max-w-7xl mx-auto">
          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-gray-300">
                    Next-Gen Wearable Tech
                  </span>
                </div>

                <h2 className="text-6xl lg:text-7xl font-black leading-tight">
                  <span className="block text-white">Augment</span>
                  <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Reality
                  </span>
                </h2>

                <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                  Revolutionary AI-powered wearable that transforms how you
                  perceive and navigate the world around you.
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                  <Brain className="w-6 h-6 text-cyan-400 mb-2" />
                  <h3 className="font-semibold text-white mb-1">AI Brain</h3>
                  <p className="text-xs text-gray-400">Real-time processing</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                  <Eye className="w-6 h-6 text-purple-400 mb-2" />
                  <h3 className="font-semibold text-white mb-1">360° Vision</h3>
                  <p className="text-xs text-gray-400">Spatial awareness</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                  <Zap className="w-6 h-6 text-pink-400 mb-2" />
                  <h3 className="font-semibold text-white mb-1">Instant</h3>
                  <p className="text-xs text-gray-400">Zero latency</p>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="group bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-300"
                >
                  <Link href="/dash">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg rounded-xl backdrop-blur-sm bg-transparent"
                >
                  <Link href="/test.mp4">Watch Demo</Link>
                </Button>
              </div>
            </div>

            {/* Right Side - Device Image */}
            <div className="relative">
              {/* Glow effects */}
              <div className="absolute -inset-8 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-3xl animate-pulse"></div>
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/30 to-purple-400/30 rounded-2xl blur-2xl"></div>

              {/* Device container */}
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl">
                <div className="relative">
                  <Image
                    src="/image.png"
                    alt="Vision AI wearable device"
                    width={500}
                    height={400}
                    className="rounded-xl shadow-2xl w-full h-auto"
                    priority
                  />

                  {/* Floating elements */}
                  <div className="absolute -top-4 -right-4 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full p-3 shadow-lg animate-bounce">
                    <Eye className="w-6 h-6 text-black" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full p-3 shadow-lg animate-pulse">
                    <Brain className="w-6 h-6 text-black" />
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-8">
                <div className="text-center bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10">
                  <div className="text-2xl font-bold text-cyan-400">99.9%</div>
                  <div className="text-xs text-gray-400">Accuracy</div>
                </div>
                <div className="text-center bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10">
                  <div className="text-2xl font-bold text-purple-400">
                    {"<1ms"}
                  </div>
                  <div className="text-xs text-gray-400">Latency</div>
                </div>
                <div className="text-center bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10">
                  <div className="text-2xl font-bold text-pink-400">24/7</div>
                  <div className="text-xs text-gray-400">Active</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-24">
        <div className="mx-auto max-w-7xl border-t border-white/10 pt-16">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2">
                <Brain className="h-4 w-4 text-cyan-300" />
                <span className="text-sm font-medium text-cyan-100">
                  Added capability
                </span>
              </div>
              <h2 className="text-4xl font-bold leading-tight text-white lg:text-5xl">
                Context Layer
              </h2>
              <p className="max-w-xl text-lg leading-8 text-gray-300">
                Vision AI now defines the missing &quot;something&quot; as an ambient
                context layer: the product capability that interprets the live
                feed, pairs it with transcript history, and presents the next
                useful signal to the wearer.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {addedCapabilities.map((capability) => {
                const Icon = capability.icon;

                return (
                  <div
                    className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                    key={capability.title}
                  >
                    <Icon className="mb-4 h-6 w-6 text-cyan-300" />
                    <h3 className="mb-2 text-lg font-semibold text-white">
                      {capability.title}
                    </h3>
                    <p className="text-sm leading-6 text-gray-400">
                      {capability.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce"></div>
      </div>
    </div>
  );
}
