import { NextFunction, Request, Response } from "express";
import prisma from "../prisma";

export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    console.log(req.user);

    const user = await prisma.user.findMany();

    res.status(201).send({ data: user, message: "Get user successfully" });
  } catch (error) {
    next(error);
  }
};
