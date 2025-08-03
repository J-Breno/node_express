import { NextFunction, Request, Response } from "express";
import { verify } from "jsonwebtoken";
import { UsersRepository } from "../modules/accounts/repositories/implementations/UsersRepository";

interface IPayload {
  sub: string;
}

export async function ensureAuthenticated(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new Error("Token missing");
  }

  const [, token] = authHeader.split(" ");

  try {
    const { sub: user_id } = verify(
      token,
      "fdsgfs532543fgdsfdfgd3476864fdvv"
    ) as IPayload;
    const userRepository = new UsersRepository();
    const user = userRepository.findById(user_id);
    if (!user) {
      throw new Error("User dos not exists!");
    }
    next();
  } catch {
    throw new Error("Invalid token!");
  }
}
