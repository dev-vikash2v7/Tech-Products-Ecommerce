// Token Middleware
import jwt from "jsonwebtoken";
import UserModel from "../models/User.model.js";
import RefreshToken from "../models/RefreshToken.js";
import { error } from "../constants.js";
import { v4 as uuidv4 } from "uuid";

const generateAccessToken = (user) => {
  // find user and sign token against user

  const access_token = jwt.sign(
    {
      userID: user._id,
    },
    "access_token"
    // {
    //   expiresIn: "7d",
    // }
  );

  return access_token;
};

const generateRefreshToken = async (user) => {
  let expiredAt = new Date();
  expiredAt.setSeconds(expiredAt.getSeconds() + 86400);
  let _token = uuidv4();

  let refreshTokenObject = new RefreshToken({
    token: _token,
    user: user._id,
    // expiryDate: expiredAt.getTime(),
  });

  const refreshToken = await refreshTokenObject.save();

  return refreshToken.token;
};

const verifyToken = (req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization) {
    return res.status(401).send({ message: "Unauthorized Access!" });
  }

  const token = authorization.replace("Bearer ", "");
  jwt.verify(token, "access_token", async (err, payload) => {
    if (err) {
      if (err instanceof jwt.TokenExpiredError) {
        return res
          .status(401)
          .send({ message: "Unauthorized! Access Token was expired!" });
      }
      return res.status(401).send({ message: "Unauthorized Access!" });
    }

    const { userID } = payload;
    // console.log("aye yo", userID);
    const user = await UserModel.findById(userID)
      .populate({
        path: "bookings",
        populate: {
          path: "class",
          model: "Classes",
        },
      })
      .populate({
        path: "classes",
        populate: {
          path: "instructor",
          model: "Users", // Assuming your instructor model is named "Users"
        },
      });
    req.user = user;
    next();
  });
};

const refreshToken = async (req, res) => {
  try {
    let { refreshToken } = req.body;

    if (refreshToken == null) {
      return res.status(403).json({
        success: false,
        data: { error: "Refresh token required" },
      });
    }

    refreshToken = await RefreshToken.findOne({ token: refreshToken });

    if (!refreshToken) {
      console.log("no refresh token");
      res.status(500).json({
        success: false,
        data: { error: "Invalid refresh token" },
      });
      return;
    }

    if (refreshToken.expiryDate.getTime() < new Date().getTime()) {
      console.log("no expired token");

      RefreshToken.findByIdAndRemove(refreshToken._id, {
        useFindAndModify: false,
      }).exec();

      res.status(500).json({
        success: false,
        data: {
          error: "Refresh Token expired",
        },
      });
      return;
    }

    const access_token = generateToken(refreshToken.user._id);

    return res.status(200).json({
      accessToken: access_token,
      refreshToken: refreshToken.token,
    });
  } catch (err) {
    return res.status(406).send({ error: error.REFRESH_TOKEN_ERROR });
  }
};

export { generateAccessToken, generateRefreshToken, verifyToken, refreshToken };
