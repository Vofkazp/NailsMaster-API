import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export interface JwtUserPayload {
  id: number;
  phone: string;
}

export const generateAccessToken = (id: number, phone: string) => {
  return jwt.sign({id, phone}, process.env.JWT_SECRET!, {expiresIn: "5m"});
};

export const generateRefreshToken = (id: number, phone: string) => {
  return jwt.sign({id, phone}, process.env.JWT_REFRESH_SECRET!, {expiresIn: "7d"});
};

export const verifyAccessToken = (token: string): JwtUserPayload => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET!);
  if (typeof decoded === "string") {
    throw new Error("Invalid token payload");
  }
  return decoded as JwtUserPayload;
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET!);
};
