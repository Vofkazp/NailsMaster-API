import {Request, RequestHandler, Response} from "express";
import {sendError} from "../middlewares/sendError";
import {Record} from "../models";

export const createRecord: RequestHandler = async (req: Request, res: Response) => {
  const {
    userId,
    serviceId,
    clientName,
    clientPhone,
    serviceName,
    serviceDescription,
    duration,
    price,
    recordDate,
    recordTime
  } = req.body;
  if (
      !userId ||
      !serviceId ||
      !clientName?.trim() ||
      !clientPhone?.trim() ||
      !serviceName?.trim() ||
      !duration ||
      !price ||
      !recordDate?.trim() ||
      !recordTime?.trim()
  ) return sendError(res, "Не все поля заполнены!");
  try {
    const record = await Record.create({
      userId: userId,
      serviceId: serviceId,
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim(),
      serviceName: serviceName.trim(),
      serviceDescription: serviceDescription?.trim() || null,
      duration: duration,
      price: price,
      recordDate: recordDate.trim(),
      recordTime: recordTime.trim(),
    });
    return res.status(201).json({status: true, response: record});
  } catch (error) {
    return sendError(res, "Ошибка сохранения данных!", 500, error);
  }
};

export const updateRecord: RequestHandler = async (req: Request, res: Response) => {
  const {
    id,
    userId,
    serviceId,
    clientName,
    clientPhone,
    serviceName,
    serviceDescription,
    duration,
    price,
    recordDate,
    recordTime
  } = req.body;
  if (
      !id ||
      !userId ||
      !serviceId ||
      !clientName?.trim() ||
      !clientPhone?.trim() ||
      !serviceName?.trim() ||
      !duration ||
      !price ||
      !recordDate?.trim() ||
      !recordTime?.trim()
  ) return sendError(res, "Не все поля заполнены!", 400);
  try {
    const record = await Record.findByPk(id);
    if (!record) {
      return sendError(res, "Запись не существует!", 404);
    }
    const result = await record.update({
      userId: userId,
      serviceId: serviceId,
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim(),
      serviceName: serviceName.trim(),
      serviceDescription: serviceDescription?.trim() || null,
      duration: duration,
      price: price,
      recordDate: recordDate.trim(),
      recordTime: recordTime.trim(),
    });
    return res.json({status: true, response: result});
  } catch (error) {
    return sendError(res, "Ошибка сохранения данных!", 500, error);
  }
};

export const getRecordList: RequestHandler = async (req: Request, res: Response) => {
  try {
    const list = await Record.findAll();
    return res.json({status: true, response: list});
  } catch (error) {
    return sendError(res, "Ошибка получения данных!", 500, error);
  }
}

export const getRecordItem: RequestHandler = async (req: Request, res: Response) => {
  const {id} = req.params;
  try {
    const item = await Record.findOne({where: {id}});
    if (!item) return sendError(res, "Запись не найдена!", 404);
    return res.json({status: true, response: item});
  } catch (error) {
    return sendError(res, "Ошибка получения данных!", 500, error);
  }
}

export const deleteRecordById: RequestHandler = async (req: Request, res: Response) => {
  const {id} = req.params;
  try {
    const record = await Record.findByPk(Number(id));
    if (!record) return sendError(res, "Запись не найден!", 404);
    await record.destroy();
    return res.json({status: true, response: true});
  } catch (error) {
    return sendError(res, "Ошибка удаления данных!", 500, error);
  }
}