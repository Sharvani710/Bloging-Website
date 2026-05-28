import { Schema, model, type HydratedDocument, Types } from "mongoose";

export interface ILike {
  blog: Types.ObjectId;
  user: Types.ObjectId;
}

const likeSchema = new Schema<ILike>(
  {
    blog: { type: Schema.Types.ObjectId, ref: "Blog", required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

likeSchema.index({ blog: 1, user: 1 }, { unique: true });

export type ILikeDocument = HydratedDocument<ILike>;

export const Like = model<ILike>("Like", likeSchema);