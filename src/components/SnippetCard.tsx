"use client";

import Link from "next/link";
import { Copy, Eye, Clock, Tag as TagIcon, ChevronRight } from "lucide-react";
import { ISnippet } from "@/models/Snippet";

interface SnippetCardProps {
  snippet: any; // Using any for simplicity with the API response, but could be ISnippet
}

export default function SnippetCard({ snippet }: SnippetCardProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(snippet.code);
    alert("Copied to clipboard!");
  };

  return (
    <div className="glass-card group flex flex-col h-full bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-indigo-500/30 transition-all duration-300">
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-wider border border-indigo-500/20">
              {snippet.language}
            </span>
            <div className="flex items-center gap-1 text-white/30 text-xs">
              <Clock size={12} />
              {new Date(snippet.createdAt).toLocaleDateString()}
            </div>
          </div>
          <button 
            onClick={copyToClipboard}
            className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-white hover:bg-indigo-500/20 transition-colors"
            title="Copy Code"
          >
            <Copy size={14} />
          </button>
        </div>

        <Link href={`/snippet/${snippet._id}`}>
          <h3 className="text-lg font-bold mb-2 group-hover:text-indigo-400 transition-colors line-clamp-1">
            {snippet.title}
          </h3>
        </Link>

        <div className="relative mb-4 overflow-hidden rounded-lg bg-black/40 border border-white/5 h-24">
          <pre className="p-3 text-[10px] text-white/40 font-mono leading-relaxed">
            {snippet.code}
          </pre>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="flex flex-wrap gap-1.5 mt-auto">
          {snippet.tags?.slice(0, 3).map((tag: string) => (
            <span key={tag} className="flex items-center gap-1 text-[10px] text-white/40 bg-white/5 px-2 py-0.5 rounded-full">
              <TagIcon size={8} />
              {tag}
            </span>
          ))}
          {snippet.tags?.length > 3 && (
            <span className="text-[10px] text-white/40 bg-white/5 px-2 py-0.5 rounded-full">
              +{snippet.tags.length - 3}
            </span>
          )}
        </div>
      </div>
      
      <Link 
        href={`/snippet/${snippet._id}`}
        className="flex items-center justify-between px-5 py-3 border-t border-white/5 bg-white/[0.02] group-hover:bg-indigo-500/5 transition-colors"
      >
        <span className="text-xs font-semibold text-white/40 group-hover:text-white transition-colors">View Details</span>
        <ChevronRight size={14} className="text-white/20 group-hover:text-indigo-400 transform group-hover:translate-x-1 transition-all" />
      </Link>
    </div>
  );
}
