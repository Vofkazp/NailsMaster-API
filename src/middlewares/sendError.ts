import {Response} from "express";

export const sendError = (res: Response, message: string, status = 400, error?: any) => {
  return res.status(status).json({
    status: false,
    message,
    error: error?.message,
  });
};