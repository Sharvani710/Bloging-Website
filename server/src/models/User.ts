import { Schema, model, type HydratedDocument, Types } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser {
  name: string;
  username: string;
  email: string;
  password: string;
  bio?: string;
  avatar?: string;
  role: "user" | "admin";
  bookmarks: Types.ObjectId[];
  followers: Types.ObjectId[];
  following: Types.ObjectId[];
  website?: string;
  location?: string;
  social?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
  };
  isEmailVerified: boolean;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true, lowercase: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true, select: false },
    bio: { type: String, default: "" },
    avatar: { type: String, default: "" },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    bookmarks: [{ type: Schema.Types.ObjectId, ref: "Blog" }],
    followers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    following: [{ type: Schema.Types.ObjectId, ref: "User" }],
    website: { type: String, default: "" },
    location: { type: String, default: "" },
    social: {
      twitter: { type: String, default: "" },
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
    },
    isEmailVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = function (password: string) {
  return bcrypt.compare(password, this.password);
};

export type IUserDocument = HydratedDocument<IUser> & {
  comparePassword(password: string): Promise<boolean>;
};

export const User = model<IUser>("User", userSchema);