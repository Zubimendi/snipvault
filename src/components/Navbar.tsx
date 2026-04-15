"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { Search, Plus, User, LogOut, Terminal } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-bg">
              <Terminal className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight gradient-text">SnipVault</span>
          </Link>
        </div>

        <div className="hidden flex-1 justify-center md:flex px-8">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
            <input
              type="text"
              placeholder="Search snippets..."
              className="w-full rounded-full border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-500/50 focus:bg-white/10"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          {session ? (
            <div className="flex items-center gap-3">
              <Link
                href="/new"
                className="flex items-center gap-2 rounded-full gradient-bg px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105"
              >
                <Plus size={16} />
                <span className="hidden sm:inline">New Snippet</span>
              </Link>
              <button
                onClick={() => signOut()}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                title="Sign Out"
              >
                <LogOut size={18} />
              </button>
              <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-indigo-500/30">
                {session.user?.image ? (
                  <img src={session.user.image} alt="User" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-indigo-500/20 text-indigo-400">
                    <User size={20} />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <button
              onClick={() => signIn("github")}
              className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-6 py-2 text-sm font-medium text-indigo-400 transition-all hover:bg-indigo-500/20"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
