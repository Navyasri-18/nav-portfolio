import { Schema, model, type Document } from "mongoose";

export interface IProject extends Document {
  title: string;
  description: string;
  points: string[];
  tags: string[];
  live?: string;
  github?: string;
  order: number;
}

const projectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  points: { type: [String], default: [] },
  tags: { type: [String], default: [] },
  live: { type: String },
  github: { type: String },
  order: { type: Number, default: 0 },
});

export default model<IProject>("Project", projectSchema);
