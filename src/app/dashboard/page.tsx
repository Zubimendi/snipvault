"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Search, Loader2, Plus, Terminal, Filter } from "lucide-react";
import { motion } from "framer-motion";
import SnippetCard from "@/components/SnippetCard";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [snippets, setSnippets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    } else if (status === "authenticated") {
      fetchSnippets();
    }
  }, [status, activeFilter]);

  const fetchSnippets = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/snippets?filter=${activeFilter === 'all' ? 'mine' : 'public'}`);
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

  if (status === "loading") return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin text-indigo-500" size={40} /></div>;
  if (!session) return null;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your <span className="gradient-text">Vault</span></h1>
          <p className="text-white/40 text-sm mt-1">Manage and access your saved code snippets.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input
              type="text"
              placeholder="Search in vault..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-full border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-500/50 focus:bg-white/10"
            />
          </div>
          <button 
            onClick={() => router.push("/new")}
            className="flex items-center gap-2 rounded-full gradient-bg px-4 py-2 text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95"
          >
            <Plus size={16} />
            New
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 border-b border-white/5 pb-4">
        <button 
          onClick={() => setActiveFilter("all")}
          className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeFilter === 'all' ? 'bg-indigo-500 text-white' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
        >
          My Snippets
        </button>
        <button 
          onClick={() => setActiveFilter("public")}
          className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeFilter === 'public' ? 'bg-indigo-500 text-white' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
        >
          Community Feed
        </button>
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
              transition={{ duration: 0.3, delay: i * 0.1 }}
            >
              <SnippetCard snippet={snippet} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white/[0.02] rounded-3xl border border-dashed border-white/10">
          <div className="h-16 w-16 items-center justify-center flex rounded-2xl bg-white/5 text-white/20 mb-4">
            <Terminal size={32} />
          </div>
          <h3 className="text-xl font-bold text-white/60">No snippets found</h3>
          <p className="text-white/30 text-sm mt-1 max-w-xs text-center">
            {searchQuery ? "Try adjusting your search filters." : "Start by creating your first code snippet to see it here."}
          </p>
          {!searchQuery && (
            <button 
              onClick={() => router.push("/new")}
              className="mt-6 text-indigo-400 font-semibold hover:text-indigo-300 flex items-center gap-2 transition-colors"
            >
              <Plus size={16} />
              Create snippet
            </button>
          )}
        </div>
      )}
    </div>
  );
}
