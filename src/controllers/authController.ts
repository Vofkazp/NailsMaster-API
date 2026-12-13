import {Request, RequestHandler, Response} from "express";
import bcrypt from "bcryptjs";
import {generateAccessToken, generateRefreshToken, verifyRefreshToken} from "../utils/jwt";
import {sendError} from "../middlewares/sendError";
import {Profile} from "../models";
import {AuthenticatedRequest} from "../middlewares/authMiddleware";

interface RefreshPayload {
  id: number;
  phone: string;
  iat: number;
  exp: number;
}

const getTimestamp = () => Math.floor(Date.now() / 1000);

export const login = async (req: Request, res: Response) => {
  const {phone, password} = req.body || {};
  if (!phone || !password) return sendError(res, "Не все поля заполнены!");
  try {
    const user = await Profile.findOne({where: {phone}});
    if (!user) return sendError(res, `Неверный номер телефона или пароль!`, 401);
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return sendError(res, "Неверный номер телефона или пароль!", 401);
    const accessToken = generateAccessToken(user.id, phone);
    const refreshToken = generateRefreshToken(user.id, phone);
    await user.update({
      refreshToken,
      dataSaveToken: getTimestamp()
    });
    return res.status(200).json({status: true, response: {accessToken, refreshToken}});
  } catch (error) {
    return sendError(res, "Ошибка получения данных!", 500, error);
  }
};

export const register = async (req: Request, res: Response) => {
  const {avatar, name, surname, profession, phone, password} = req.body || {};
  if (!phone || !name || !surname || !profession || !password) return sendError(res, "Не все поля заполнены!");
  try {
    const existingUser = await Profile.findOne({
      where: {phone},
    });
    if (existingUser) return sendError(res, "Пользователь с таким номером телефона уже зарегистрирован!");
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await Profile.create({
      avatar: avatar || null, name, surname, profession, phone, password: hashedPassword, refreshToken: null
    });
    const accessToken = generateAccessToken(user.id, phone);
    const refreshToken = generateRefreshToken(user.id, phone);
    await user.update({
      refreshToken,
      dataSaveToken: getTimestamp()
    });
    return res.status(201).json({
      status: true,
      response: {accessToken, refreshToken},
    });
  } catch (error) {
    return sendError(res, "Ошибка сохранения данных!", 500, error);
  }
};

export const refresh = async (req: Request, res: Response) => {
  const {token} = req.body;
  if (!token) return sendError(res, "Token не передан!");
  try {
    const decoded = verifyRefreshToken(token) as RefreshPayload;
    const user = await Profile.findByPk(decoded.id);
    if (!user) return sendError(res, "Пользователь не найден!", 404);
    if (!user.refreshToken || user.refreshToken !== token) return sendError(res, "Не верный refresh token!");
    if (!user.dataSaveToken || user.dataSaveToken > decoded.exp) return sendError(res, "Refresh token не действительный!");
    const accessToken = generateAccessToken(user.id, user.phone);
    const refreshToken = generateRefreshToken(user.id, user.phone);
    await user.update({
      refreshToken,
      dataSaveToken: getTimestamp()
    });
    return res.status(200).json({
      status: true,
      response: {accessToken, refreshToken},
    });
  } catch (error) {
    return sendError(res, "Ошибка refresh token!", 500, error);
  }
};

export const getCurrentUser: RequestHandler = async (req: Request, res: Response) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const user = await Profile.findByPk(authReq.user.id);
    if (!user) return sendError(res, "Invalid token!", 401);
    const {password, refreshToken, dataSaveToken, ...safeUser} = user.toJSON();
    return res.status(200).json({
      status: true,
      response: safeUser
    });
  } catch (error) {
    return sendError(res, "Токен не прошел проверку!", 401, error);
  }
};