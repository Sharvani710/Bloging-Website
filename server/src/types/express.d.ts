import type { IUserDocument } from "../models/User.js";

declare global {
  namespace Express {
    interface Request {
      user: IUserDocument | any;
      file?: Express.Multer.File;
    }
  }
}

export {};