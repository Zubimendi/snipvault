export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Snippet from "@/models/Snippet";

// GET /api/snippets - List snippets
export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const { searchParams } = new URL(req.url);
    const filter = searchParams.get("filter") || "all"; // all, mine, public

    await connectDB();

    let query: any = {};

    if (filter === "mine") {
      if (!session || !session.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      query.userId = (session.user as any).id;
    } else if (filter === "public") {
      query.isPublic = true;
    } else {
      // Default: show public and mine
      if (session && session.user) {
        query = { $or: [{ isPublic: true }, { userId: (session.user as any).id }] };
      } else {
        query.isPublic = true;
      }
    }

    const snippets = await Snippet.find(query).sort({ createdAt: -1 });
    return NextResponse.json(snippets);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/snippets - Create snippet
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    const { title, code, language, tags, isPublic } = data;

    if (!title || !code || !language) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await connectDB();

    const newSnippet = new Snippet({
      title,
      code,
      language,
      tags: tags || [],
      userId: (session.user as any).id,
      isPublic: isPublic || false,
    });

    await newSnippet.save();

    return NextResponse.json(newSnippet, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
