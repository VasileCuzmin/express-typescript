import { Request, Response, NextFunction } from "express";

export const validateNumericId = (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.params;
  const regex = /^\d+$/;
  if (!regex.test(id)) {
    res.status(400).json({ message: "Pet ID must be a number" });
  } else {
    next();
  }
};

export const pleaseAuth = (
  req: Request<{}, unknown, {}, { password: string }>,
  res: Response<{ message: string }>,
  next: NextFunction,
) => {
  const { password } = req.query;

  if (password !== "please") {
    res.status(401);
  } else {
    next();
  }
};
