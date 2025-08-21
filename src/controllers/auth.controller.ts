import { NextFunction, Request, Response } from "express";
import { User } from "@prisma/client";
import { compare, genSalt, hash } from "bcrypt";
import prisma from "../prisma";
import { generateToken } from "../utils/jwt";

// Register
export const signUp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body as User;

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (user) {
      res.status(401).send({ message: "User is already registered" });
      return;
    }

    const salt = await genSalt(10);
    const hashedPassword = await hash(password, salt);

    const payload = {
      ...(req.body as User),
      password: hashedPassword,
    };

    await prisma.user.create({
      data: payload,
    });

    res.status(201).send({ message: "Registered sucessfully" });
  } catch (error) {
    next(error);
  }
};

// Login
export const signIn = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, password } = req.body as User;

  try {
    // Get user
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    // If email doesnt exist
    if (!user) {
      res.status(401).send({ message: "Invalid email or password" });
      return;
    }

    const { password: existingPassword, ...restUser } = user;

    // Compare exist password to inputted user password
    const isValidPass = await compare(password, existingPassword);

    // If invalid password
    if (!isValidPass) {
      res.status(401).send({ message: "Invalid email or password" });
      return;
    }

    const dataToken = {
      email: user.email,
      role: user.role,
    };

    // Generate token / encode
    const token = generateToken(dataToken, "1h");

    const resUser = {
      ...restUser,
      token,
    };

    res.status(201).send({
      data: resUser,
      message: "Login successfully",
    });
  } catch (error) {
    next(error);
  }
};
