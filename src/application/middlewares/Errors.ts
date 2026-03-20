import { NextFunction, Request, Response } from "express";
import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";

export default function Errors(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message
    });
  }

  console.error(err);

  return res.status(status.INTERNAL_SERVER_ERROR).json({
    message: "Erro interno do servidor"
  });
}
