import {Request, RequestHandler, Response} from "express";
import {sendError} from "../middlewares/sendError";
import {User} from "../models";

export const createUser: RequestHandler = async (req: Request, res: Response) => {
  const {name, surname, phone} = req.body;
  if (!name?.trim() || !phone?.trim()) return sendError(res, "Не все поля заполнены!");
  try {
    const existingUser = await User.findOne({where: {phone}});
    if (existingUser) {
      return sendError(res, "Пользователь с таким номером уже существует!", 409);
    }
    const user = await User.create({
      name: name.trim(),
      surname: surname?.trim() || null,
      phone: phone.trim(),
    });
    return res.status(201).json({status: true, response: user});
  } catch (error) {
    return sendError(res, "Ошибка сохранения данных!", 500, error);
  }
};

export const updateUser: RequestHandler = async (req: Request, res: Response) => {
  const {id, name, surname, phone} = req.body;
  if (!id || !name?.trim() || !phone?.trim()) return sendError(res, "Не все поля заполнены!", 400);
  try {
    const user = await User.findByPk(id);
    if (!user) {
      return sendError(res, "Пользователя не существует!", 404);
    }
    if (phone.trim() !== user.phone) {
      const existingUser = await User.findOne({where: {phone: phone.trim()}});
      if (existingUser && existingUser.id !== user.id) {
        return sendError(res, "Пользователь с таким номером уже существует!", 409);
      }
    }
    const result = await user.update({
      name: name.trim(),
      surname: surname?.trim() || null,
      phone: phone.trim()
    });
    return res.json({status: true, response: result});
  } catch (error) {
    return sendError(res, "Ошибка сохранения данных!", 500, error);
  }
};

export const getUsersList: RequestHandler = async (req: Request, res: Response) => {
  try {
    const list = await User.findAll();
    return res.json({status: true, response: list});
  } catch (error) {
    return sendError(res, "Ошибка получения данных!", 500, error);
  }
}

export const getUserItem: RequestHandler = async (req: Request, res: Response) => {
  const {id} = req.params;
  try {
    const item = await User.findOne({where: {id}});
    if (!item) return sendError(res, "Пользователь не найден!", 404);
    return res.json({status: true, response: item});
  } catch (error) {
    return sendError(res, "Ошибка получения данных!", 500, error);
  }
}

export const deleteUserById: RequestHandler = async (req: Request, res: Response) => {
  const {id} = req.params;
  try {
    const user = await User.findByPk(Number(id));
    if (!user) return sendError(res, "Пользователь не найден!", 404);
    await user.destroy();
    return res.json({status: true, response: true});
  } catch (error) {
    return sendError(res, "Ошибка удаления данных!", 500, error);
  }
}