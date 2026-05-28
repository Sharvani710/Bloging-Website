import { Schema, model, type HydratedDocument, Types } from "mongoose";

export interface IComment {
  blog: Types.ObjectId;
  author: Types.ObjectId;
  content: string;
  parentComment?: Types.ObjectId;
  likesCount: number;
}

const commentSchema = new Schema<IComment>(
  {
    blog: { type: Schema.Types.ObjectId, ref: "Blog", required: true },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true, trim: true },
    parentComment: { type: Schema.Types.ObjectId, ref: "Comment", default: null },
    likesCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type ICommentDocument = HydratedDocument<IComment>;

export const Comment = model<IComment>("Comment", commentSchema);