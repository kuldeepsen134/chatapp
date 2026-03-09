import { Request, Response } from "express";
import { User } from "../models/user";
import { handleError, handleResponse } from "../utils/helper";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const user = await User.create({ name, email });
    handleResponse(res, 201, user, "User created successfully", true);
  } catch (error: any) {
    handleError(res, error, 500, false);
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    handleResponse(res, 200, users, "Users retrieved successfully", true);
  } catch (error: any) {
    handleError(res, error, 500, false);
  }
};

// export const getUser = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const user = await User.findByPk(id);
//     if (!user) {
//       return handleResponse(res, 404, null, "User not found", false);
//     }
//     handleResponse(res, 200, user, "User retrieved successfully", true);
//   } catch (error: any) {
//     handleError(res, error, 500, false);
//   }
// };
