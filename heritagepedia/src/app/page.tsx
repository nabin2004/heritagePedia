"use client";

import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Mountain, Sparkles, BookOpen, Users, Paintbrush, Landmark } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const categories = [
    {
      title: "Architecture",
      description: "Temples, palaces, and ancient urban planning that define Nepal’s cultural identity.",
      icon: <Landmark className="w-6 h-6 text-red-600" />,
      gradient: "from-red-500 to-orange-400"
    },
    {
      title: "Festivals",
      description: "Rituals, processions, and living traditions passed through generations.",
      icon: <Sparkles className="w-6 h-6 text-green-600" />,
      gradient: "from-green-500 to-emerald-400"
    },
    {
      title: "Art & Literature",
      description: "From paubha paintings to manuscripts — the creative expression of Nepalese heritage.",
      icon: <Paintbrush className="w-6 h-6 text-purple-600" />,
      gradient: "from-purple-500 to-pink-400"
    },
    {
      title: "Research Papers",
      description: "Explore academic works, archaeology reports, and preservation studies.",
      icon: <BookOpen className="w-6 h-6 text-blue-600" />,
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      title: "Communities",
      description: "Ethnic groups, languages, and cultural practices shaping identity across regions.",
      icon: <Users className="w-6 h-6 text-amber-600" />,
      gradient: "from-yellow-500 to-amber-400"
    },
    {
      title: "Conservation",
      description: "Ongoing efforts, challenges, and policies for heritage protection.",
      icon: <Mountain className="w-6 h-6 text-teal-600" />,
      gradient: "from-teal-500 to-green-400"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-amber-50 text-gray-900 font-sans overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-30 w-full border-b bg-white/80 backdrop-blur-lg shadow-sm transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <Mountain className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-red-700 to-orange-600 bg-clip-text text-transparent">
              Heritage<span className="font-light">Pedia</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8 font-medium text-gray-700">
            {["Explore", "Collections", "Research", "About"].map((item) => (
              <a
                key={item}
                href="#"
                className="relative group transition"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          <Button className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 border-0 shadow-md">
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero */}
      <main role="main" className="relative flex-grow flex items-center justify-center px-6 py-16 w-full max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="flex flex-col items-center space-y-8">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-red-500 via-orange-400 to-yellow-400 rounded-3xl flex items-center justify-center shadow-2xl">
                <Image
                  src="/heritage.png"
                  alt="HeritagePedia logo"
                  width={80}
                  height={80}
                  className="rounded-2xl"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
                Explore Nepal’s{" "}
                <span className="block text-transparent bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text">
                  Cultural Heritage
                </span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                A living encyclopedia and research assistant preserving the diverse architecture, festivals,
                art, and traditions that define Nepal.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-center w-full max-w-2xl space-x-4">
              <Input
                type="text"
                placeholder="Search monuments, festivals, art, or research..."
                className="text-lg px-6 py-6 rounded-2xl border-2 border-gray-200 focus:border-red-300 focus:ring-2 focus:ring-red-100 bg-white/80 backdrop-blur-sm shadow-lg"
              />
              <Button className="px-8 py-6 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-lg">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
          >
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="cursor-pointer"
              >
                <Card className="bg-white/80 backdrop-blur-sm border border-gray-100 shadow-md rounded-3xl hover:shadow-xl transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      {cat.icon}
                      <CardTitle className="text-lg font-bold text-gray-800">
                        {cat.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm leading-relaxed">{cat.description}</p>
                    <div className="mt-3 text-sm text-red-600 font-medium flex items-center">
                      Explore more
                      <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "500+", label: "Heritage Sites" },
              { number: "50+", label: "Ethnic Groups" },
              { number: "1000+", label: "Research Papers" },
              { number: "120+", label: "Festivals" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-gray-600 mt-2 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t bg-white/70 backdrop-blur-xl p-8 text-center text-sm text-gray-600">
        <p>
          © {new Date().getFullYear()} <span className="font-semibold text-gray-800">HeritagePedia</span>.  
          Made with ❤️ in Nepal. Built with Next.js & shadcn/ui.
        </p>
      </footer>
    </div>
  );
}
