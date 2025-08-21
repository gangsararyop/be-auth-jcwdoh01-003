import { NextFunction, Request, Response } from "express";
import { verify } from "jsonwebtoken";
import dotenv from "dotenv";
import { User } from "@prisma/client";

dotenv.config;

interface IDecodedToken {
  email: User["email"];
  role: User["role"];
}

declare module "express-serve-static-core" {
  interface Request {
    user?: IDecodedToken;
  }
}

export const authUser = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  const token = authHeader?.replace("Bearer", "").trim() as string;

  verify(token, process.env.JWT_KEY as string, (error, decodedObject) => {
    // Invalid token
    // Expired token
    if (error) {
      res.status(401).send({
        message: "User not authorized",
      });
      return;
    }

    req.user = decodedObject as IDecodedToken;
  });

  next();
};

export const authAdmin = (req: Request, res: Response, next: NextFunction) => {
  const { role } = req.user || {};

  if (role !== "ADMIN") {
    res.status(401).send({ message: "User not authorized" });
    return;
  }

  next();
};
