import {Request, RequestHandler, Response} from "express";
import {sendError} from "../middlewares/sendError";
import {Service} from "../models";

export const createService: RequestHandler = async (req: Request, res: Response) => {
  const {name, description, duration, price} = req.body;
  if (!name?.trim() || !description?.trim() || !duration || !price) return sendError(res, "Не все поля заполнены!");
  try {
    const service = await Service.create({
      name: name.trim(),
      description: description?.trim(),
      duration: duration,
      price: price
    });
    return res.status(201).json({status: true, response: service});
  } catch (error) {
    return sendError(res, "Ошибка сохранения данных!", 500, error);
  }
};

export const updateService: RequestHandler = async (req: Request, res: Response) => {
  const {id, name, description, duration, price} = req.body;
  if (!id || !name?.trim() || !description?.trim() || !duration || !price) return sendError(res, "Не все поля заполнены!", 400);
  try {
    const service = await Service.findByPk(id);
    if (!service) {
      return sendError(res, "Сервис отсутствует!", 404);
    }
    const result = await service.update({
      name: name.trim(),
      description: description?.trim(),
      duration: duration,
      price: price
    });
    return res.json({status: true, response: result});
  } catch (error) {
    return sendError(res, "Ошибка сохранения данных!", 500, error);
  }
};

export const getServiceList: RequestHandler = async (req: Request, res: Response) => {
  try {
    const service = await Service.findAll();
    return res.json({status: true, response: service});
  } catch (error) {
    return sendError(res, "Ошибка получения данных!", 500, error);
  }
}

export const getServiceItem: RequestHandler = async (req: Request, res: Response) => {
  const {id} = req.params;
  try {
    const item = await Service.findOne({where: {id}});
    if (!item) return sendError(res, "Сервис не найден!", 404);
    return res.json({status: true, response: item});
  } catch (error) {
    return sendError(res, "Ошибка получения данных!", 500, error);
  }
}

export const deleteServiceById: RequestHandler = async (req: Request, res: Response) => {
  const {id} = req.params;
  try {
    const service = await Service.findByPk(Number(id));
    if (!service) return sendError(res, "Сервис не найден!", 404);
    await service.destroy();
    return res.json({status: true, response: true});
  } catch (error) {
    return sendError(res, "Ошибка удаления данных!", 500, error);
  }
}