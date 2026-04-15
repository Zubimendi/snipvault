"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { 
  ArrowLeft, Copy, Trash, Loader2, Sparkles, 
  Terminal, Calendar, Tag as TagIcon, Globe, Lock
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SnippetEditor from "@/components/SnippetEditor";

export default function SnippetDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  
  const [snippet, setSnippet] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isExplaining, setIsExplaining] = useState(false);
  const [explanation, setExplanation] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSnippet();
  }, [id]);

  const fetchSnippet = async () => {
    try {
      const res = await fetch(`/api/snippets/${id}`);
      if (!res.ok) throw new Error("Snippet not found or unauthorized");
      const data = await res.json();
      setSnippet(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplain = async () => {
    if (explanation) return; // Don't re-run if we already have it
    setIsExplaining(true);
    try {
      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: snippet.code, language: snippet.language }),
      });
      const data = await res.json();
      if (data.explanation) {
        setExplanation(data.explanation);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsExplaining(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this snippet?")) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/snippets/${id}`, { method: "DELETE" });
      if (res.ok) {
        router.push("/dashboard");
      }
    } catch (err) {
      alert("Failed to delete");
    } finally {
      setIsDeleting(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(snippet.code);
    alert("Code copied!");
  };

  if (isLoading) return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin text-indigo-500" size={40} /></div>;
  if (error) return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h2 className="text-2xl font-bold text-red-400 mb-2">Error</h2>
      <p className="text-white/40 mb-6">{error}</p>
      <button onClick={() => router.push("/")} className="text-indigo-400 font-semibold flex items-center gap-2">
        <ArrowLeft size={16} /> Go Back
      </button>
    </div>
  );

  const isOwner = (session?.user as any)?.id === snippet.userId;

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-4">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to vault
          </button>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-extrabold tracking-tight">{snippet.title}</h1>
            {snippet.isPublic ? (
              <Globe size={16} className="text-emerald-400" />
            ) : (
              <Lock size={16} className="text-amber-400" />
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/40">
            <div className="flex items-center gap-2">
              <Calendar size={14} />
              {new Date(snippet.createdAt).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-2">
              <Terminal size={14} />
              <span className="uppercase text-xs font-bold tracking-widest text-indigo-400">{snippet.language}</span>
            </div>
            {snippet.tags?.map((tag: string) => (
              <div key={tag} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5">
                <TagIcon size={12} className="text-white/20" />
                <span>{tag}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 self-end md:self-auto">
          <button 
            onClick={copyCode}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all font-semibold"
          >
            <Copy size={18} />
            Copy Code
          </button>
          {isOwner && (
            <button 
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-3 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-all"
            >
              {isDeleting ? <Loader2 className="animate-spin" size={18} /> : <Trash size={18} />}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card overflow-hidden">
            <SnippetEditor 
              code={snippet.code} 
              language={snippet.language} 
              onChange={() => {}} // Read only in this view
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border-indigo-500/20">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-indigo-400" size={20} />
              <h3 className="text-xl font-bold">AI Insight</h3>
            </div>
            
            <p className="text-white/50 text-sm mb-6 leading-relaxed">
              Understand the logic behind this snippet instantly. Powered by Gemini Flash.
            </p>

            {!explanation ? (
              <button
                onClick={handleExplain}
                disabled={isExplaining}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50"
              >
                {isExplaining ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Analyzing Code...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    Explain this snippet
                  </>
                )}
              </button>
            ) : (
              <div className="space-y-4">
                <div className="prose prose-invert max-w-none text-sm text-white/70 leading-relaxed bg-black/30 p-4 rounded-xl border border-indigo-500/10">
                  {explanation}
                </div>
                <button 
                  onClick={() => setExplanation("")}
                  className="text-xs text-white/30 hover:text-white transition-colors"
                >
                  Clear explanation
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
