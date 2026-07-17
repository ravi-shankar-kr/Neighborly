import { config } from "../config/config.js";
import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const register = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await userModel.findOne({
      $or: [{ userName }, { email }],
    });

    if (existingUser) {
      res.status(409).json({
        success: false,
        message: "user is already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      userName,
      email,
      password: hashPassword,
    });

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      config.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.cookie("token", token);

    return res.status(201).json({
      success: true,
      message: "User register Successfully",
      data: {
        id: user._id,
        name: userName.userName,
        email: email.email,
      },
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server error",
    });
  }
};




export const login = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    const user = await userModel.findOne({
      $or: [{ userName }, { email }, {password}],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not exists",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    const token =  jwt.sign({
        id: user._id,
        email: user.email
    }, config.JWT_SECRET, {
        expiresIn: "7d"
    })

    res.cookie("token", token)

    return res.status(201).json({
        success: true,
        message: "user Login successfully"
    })
  } catch (error) {
    console.log(error);

    return res.status(500).json({
        success: false,
        message: "Internal server error "
    })
    
  }
};
