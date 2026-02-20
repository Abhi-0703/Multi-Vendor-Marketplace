import { User } from "../models/User.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import {
  generateAccessToken,
  generateRefreshToken
} from "../services/token.service.js";

export const register = async (req, res, next) => {
  const { name, email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) return next(new ApiError(400, "Email already exists"));

  const user = await User.create({ name, email, password });

  res.status(201).json(new ApiResponse(true, "User registered"));
};

export const login = async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password)))
    return next(new ApiError(401, "Invalid credentials"));

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false
  });

  res.json(
    new ApiResponse(true, "Login successful", {
      accessToken,
      user
    })
  );
};

export const refresh = async (req, res, next) => {
  const { refreshToken } = req.cookies;

  if (!refreshToken) return next(new ApiError(401, "No refresh token"));

  const user = await User.findOne({ refreshToken });
  if (!user) return next(new ApiError(403, "Invalid refresh token"));

  const accessToken = generateAccessToken(user._id);

  res.json(new ApiResponse(true, "Token refreshed", { accessToken }));
};

export const logout = async (req, res) => {
  res.clearCookie("refreshToken");
  res.json(new ApiResponse(true, "Logged out"));
};