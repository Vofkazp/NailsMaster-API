import {NextFunction, Request, Response} from "express";
import {verifyAccessToken} from "../utils/jwt";
import {sendError} from "./sendError";

export interface AuthenticatedRequest extends Request {
  user: {
    id: number;
    phone: string;
  };
}

export interface OptionalAuthRequest extends Request {
  user?: {
    id: number;
    phone: string;
  };
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return sendError(res, "Токен не прошел проверку!", 401);
  const token = authHeader.split(" ")[1];
  try {
    req.user = verifyAccessToken(token);
    return next();
  } catch (error) {
    sendError(res, "Invalid token!", 401, error);
  }
};

export const optionalAuthMiddleware = (
    req: OptionalAuthRequest,
    res: Response,
    next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return next();
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    return next();
  }
  try {
    req.user = verifyAccessToken(token);
  } catch (err) {
  }
  next();
};