"use client";

import Editor from "@monaco-editor/react";
import { useState } from "react";

interface SnippetEditorProps {
  code: string;
  language: string;
  onChange: (value: string | undefined) => void;
}

export default function SnippetEditor({ code, language, onChange }: SnippetEditorProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#1e1e1e]">
      <Editor
        height="400px"
        language={language}
        value={code}
        theme="vs-dark"
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
          padding: { top: 16, bottom: 16 },
          roundedSelection: true,
          cursorSmoothCaretAnimation: "on",
          smoothScrolling: true,
        }}
      />
    </div>
  );
}
