import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Zap, Eye, Brain } from "lucide-react";

const features = [
  {
    icon: <Brain className="mb-2 size-6 text-cyan-400" />,
    title: "AI Brain",
    description: "Real-time processing",
  },
  {
    icon: <Eye className="mb-2 size-6 text-purple-400" />,
    title: "360° Vision",
    description: "Spatial awareness",
  },
  {
    icon: <Zap className="mb-2 size-6 text-pink-400" />,
    title: "Instant",
    description: "Zero latency",
  },
];

const stats = [
  { value: "99.9%", label: "Accuracy", className: "text-cyan-400" },
  { value: "<1ms", label: "Latency", className: "text-purple-400" },
  { value: "24/7", label: "Active", className: "text-pink-400" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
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
                <Badge
                  variant="outline"
                  className="gap-2 rounded-full border-white/10 bg-white/5 px-4 py-2 text-sm font-normal text-gray-300 backdrop-blur-sm"
                >
                  <Zap className="size-4 text-cyan-400" />
                  Next-Gen Wearable Tech
                </Badge>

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
                {features.map((feature) => (
                  <Card
                    key={feature.title}
                    className="border-white/10 bg-white/5 py-0 text-white shadow-none backdrop-blur-sm"
                  >
                    <CardContent className="p-4">
                      {feature.icon}
                      <h3 className="mb-1 font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="text-xs text-gray-400">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="group bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-300"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg rounded-xl backdrop-blur-sm bg-transparent"
                >
                  Watch Demo
                </Button>
              </div>
            </div>

            {/* Right Side - Device Image */}
            <div className="relative">
              {/* Glow effects */}
              <div className="absolute -inset-8 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-3xl animate-pulse"></div>
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/30 to-purple-400/30 rounded-2xl blur-2xl"></div>

              {/* Device container */}
              <Card className="relative border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-0 shadow-2xl backdrop-blur-xl">
                <CardContent className="p-8">
                  <div className="relative">
                    <Image
                      src="/image.png"
                      alt="Vision AI wearable device"
                      width={500}
                      height={400}
                      className="h-auto w-full rounded-xl shadow-2xl"
                      priority
                    />

                    {/* Floating elements */}
                    <div className="absolute -top-4 -right-4 animate-bounce rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 p-3 shadow-lg">
                      <Eye className="size-6 text-black" />
                    </div>
                    <div className="absolute -bottom-4 -left-4 animate-pulse rounded-full bg-gradient-to-r from-purple-400 to-pink-400 p-3 shadow-lg">
                      <Brain className="size-6 text-black" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Stats */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-8">
                {stats.map((stat) => (
                  <Card
                    key={stat.label}
                    className="gap-0 border-white/10 bg-black/50 px-4 py-2 text-center shadow-none backdrop-blur-sm"
                  >
                    <div className={`text-2xl font-bold ${stat.className}`}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </Card>
                ))}
              </div>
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
