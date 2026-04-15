import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISnippet extends Document {
  title: string;
  code: string;
  language: string;
  tags: string[];
  userId: string;
  isPublic: boolean;
  explanation?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SnippetSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    code: { type: String, required: true },
    language: { type: String, required: true },
    tags: [{ type: String }],
    userId: { type: String, required: true },
    isPublic: { type: Boolean, default: false },
    explanation: { type: String },
  },
  { timestamps: true }
);

// Add text index for search
SnippetSchema.index({ title: "text", code: "text", tags: "text" });

const Snippet: Model<ISnippet> =
  mongoose.models.Snippet || mongoose.model<ISnippet>("Snippet", SnippetSchema);

export default Snippet;
