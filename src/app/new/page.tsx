"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Save, Loader2, Tag, Globe, Lock } from "lucide-react";
import { motion } from "framer-motion";
import SnippetEditor from "@/components/SnippetEditor";

const LANGUAGES = [
  "javascript", "typescript", "python", "java", "cpp", "csharp", "go", "rust", "html", "css", "sql", "markdown"
];

export default function NewSnippet() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("// Paste your code here...");
  const [language, setLanguage] = useState("javascript");
  const [tags, setTags] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  if (status === "loading") return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin text-indigo-500" size={40} /></div>;
  if (!session) {
    router.push("/");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !code) return;

    setIsSaving(true);
    try {
      const res = await fetch("/api/snippets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          code,
          language,
          tags: tags.split(",").map(t => t.trim()).filter(Boolean),
          isPublic
        }),
      });

      if (res.ok) {
        router.push("/dashboard");
      } else {
        alert("Failed to save snippet");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Create <span className="gradient-text">New Snippet</span></h1>
        <button
          onClick={handleSubmit}
          disabled={isSaving}
          className="flex items-center gap-2 rounded-full gradient-bg px-6 py-2.5 font-semibold text-white transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100"
        >
          {isSaving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
          Save Snippet
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/60">Snippet Title</label>
            <input
              type="text"
              placeholder="e.g. Auth Middleware for Next.js"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 p-4 outline-none transition-all focus:border-indigo-500/50 focus:bg-white/10"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/60">Code Content</label>
            <SnippetEditor code={code} language={language} onChange={(v) => setCode(v || "")} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/60">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-indigo-500/50"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang} value={lang} className="bg-[#1e1f2e]">{lang.toUpperCase()}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/60">Tags (comma separated)</label>
              <div className="relative">
                <Tag className="absolute left-3 top-3.5 text-white/30" size={16} />
                <input
                  type="text"
                  placeholder="react, api, auth"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 p-3 pl-10 outline-none focus:border-indigo-500/50"
                />
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <label className="text-sm font-medium text-white/60">Visibility</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsPublic(false)}
                  className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${!isPublic ? 'border-indigo-500/50 bg-indigo-500/10 text-indigo-400' : 'border-white/10 bg-white/5 text-white/40'}`}
                >
                  <Lock size={16} />
                  Private
                </button>
                <button
                  type="button"
                  onClick={() => setIsPublic(true)}
                  className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${isPublic ? 'border-indigo-500/50 bg-indigo-500/10 text-indigo-400' : 'border-white/10 bg-white/5 text-white/40'}`}
                >
                  <Globe size={16} />
                  Public
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
