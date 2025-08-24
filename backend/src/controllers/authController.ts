import type { Request, Response } from "express";
import AuthService from "../services/authService.js";
import type { ApiResponse } from "../types/ApiResponse.js";
import STATUS_CODES from "../utils/statusCodes.js";
import { catchAsync } from "../utils/catchAsync.js";

class AuthController {
  static register = catchAsync(async (req: Request, res: Response) => {
    const user = await AuthService.register(req.body);

    const response: ApiResponse<{ token: string }> = {
      success: true,
      message: "User registered successfully",
      data: {
        token: user.token,
      },
    };

    res.status(STATUS_CODES.CREATED).json(response);
  });

  static login = catchAsync(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const user = await AuthService.login(email, password);

    const response: ApiResponse<{ token: string }> = {
      success: true,
      message: "User logined successfully",
      data: {
        token: user.token,
      },
    };

    res.status(STATUS_CODES.OK).json(response);
  });
}

export default AuthController;
