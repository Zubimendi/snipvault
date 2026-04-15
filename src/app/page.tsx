"use client";

import { useSession, signIn } from "next-auth/react";
import { ArrowRight, Code, Zap, Shield, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="flex flex-col items-center py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-400"
        >
          <Sparkles size={14} />
          <span>AI-Powered Suite for Developers</span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl"
        >
          Your Code, <span className="gradient-text">Searchable</span> and <span className="gradient-text">Explained</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 max-w-2xl text-lg text-white/60 leading-relaxed font-light"
        >
          SnipVault is the ultimate home for your code snippets. Fast search, tag filtering, and instant AI explanations to help you understand complex logic.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          {session ? (
            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-full gradient-bg px-8 py-4 text-base font-semibold text-white transition-all hover:scale-105 active:scale-95"
            >
              Go to Dashboard
              <ArrowRight size={18} />
            </Link>
          ) : (
            <button
              onClick={() => signIn("github")}
              className="flex items-center gap-2 rounded-full gradient-bg px-8 py-4 text-base font-semibold text-white transition-all hover:scale-105 active:scale-95"
            >
              Get Started for Free
              <ArrowRight size={18} />
            </button>
          )}
          <Link
            href="/public"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10 hover:border-white/20"
          >
            Explore Public Snippets
          </Link>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid w-full grid-cols-1 gap-6 py-20 md:grid-cols-3">
        {[
          {
            title: "Instant Search",
            description: "Find any snippet in milliseconds with our fuzzy search architecture.",
            icon: Shield,
            color: "text-blue-400"
          },
          {
            title: "AI Explained",
            description: "One-click AI explanation powered by Gemini to break down complex logic.",
            icon: Zap,
            color: "text-yellow-400"
          },
          {
            title: "VS Code Core",
            description: "Edit snippets with the powerful Monaco editor, just like in VS Code.",
            icon: Code,
            color: "text-purple-400"
          }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
            className="glass-card group p-8"
          >
            <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 transition-transform group-hover:scale-110 ${feature.color}`}>
              <feature.icon size={24} />
            </div>
            <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
            <p className="text-white/50">{feature.description}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
