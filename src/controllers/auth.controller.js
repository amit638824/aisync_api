import { generateToken } from "../utils/jwt.js";
 import {createResponse} from '../utils/createResponse.js'
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "Test@12345";
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return createResponse(res, {
        statusCode: 400,
        success: false,
        message: "Email and password are required",
        error: true,
      });
    }

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return createResponse(res, {
        statusCode: 401,
        success: false,
        message: "Invalid email or password",
        error: true,
      });
    }

    const token = await generateToken({
      email,
      role: "admin",
    });

    return createResponse(res, {
      statusCode: 200,
      success: true,
      message: "Login successful",
      data: { token, email },
    });
  } catch (err) {
    return createResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal server error",
      data: err.message,
      error: true,
    });
  }
};
export const dashboard = async (req, res) => {
  try {
    return createResponse(res, {
      statusCode: 200,
      message: "Welcome to Admin Dashboard",
      data: req.user,
    });
  } catch (err) {
    return createResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal server error",
      data: err.message,
      error: true,
    });
  }
};


