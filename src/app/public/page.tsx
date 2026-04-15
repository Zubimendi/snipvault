"use client";

import { useEffect, useState } from "react";
import { Search, Loader2, Play, Globe } from "lucide-react";
import { motion } from "framer-motion";
import SnippetCard from "@/components/SnippetCard";

export default function PublicSnippets() {
  const [snippets, setSnippets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchPublicSnippets();
  }, []);

  const fetchPublicSnippets = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/snippets?filter=public");
      const data = await res.json();
      if (Array.isArray(data)) {
        setSnippets(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredSnippets = snippets.filter((s: any) => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.language.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.tags.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      <div className="text-center py-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-4"
        >
          <Globe size={12} />
          <span>COMMUNITY VAULT</span>
        </motion.div>
        <h1 className="text-4xl font-bold tracking-tight">Public <span className="gradient-text">Snippets</span></h1>
        <p className="text-white/40 text-sm mt-4 max-w-xl mx-auto">
          Explore code snippets shared by the community. Learn from others and save what you find useful.
        </p>
      </div>

      <div className="max-w-md mx-auto relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
        <input
          type="text"
          placeholder="Search community snippets..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-full border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm outline-none transition-all focus:border-indigo-500/50 focus:bg-white/10"
        />
      </div>

      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="animate-spin text-white/20" size={32} />
        </div>
      ) : filteredSnippets.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSnippets.map((snippet: any, i) => (
            <motion.div
              key={snippet._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <SnippetCard snippet={snippet} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white/[0.02] rounded-3xl border border-dashed border-white/10">
          <h3 className="text-xl font-bold text-white/60">No public snippets yet</h3>
          <p className="text-white/30 text-sm mt-1">Be the first to share your knowledge with the world!</p>
        </div>
      )}
    </div>
  );
}
