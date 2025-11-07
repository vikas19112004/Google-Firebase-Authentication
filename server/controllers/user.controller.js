import UserModel from "../models/userDetails.js";
import jwt from "jsonwebtoken";

export const loginOrRegister = async (req, res) => {
  try {
    const { username, email, profilePicUrl } = req.body;

    let message = "";

    if (!username || !email || !profilePicUrl) {
      return res.json({ success: false, message: "All fields are required!" });
    }

    let user = await UserModel.findOne({ email });

    if (!user) {
      const newUser = new UserModel({
        username: username,
        email: email,
        profilePicUrl: profilePicUrl,
      });

      await newUser.save();
      user = newUser;

      message = "Successfully registerd.";
    } else {
      message = "Successfully loggedin.";
    }

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res
      .status(200)
      .json({ success: true, message: message, user, token });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const isAuthanticated = async (req, res) => {
  try {
    return res.status(200).json({ success: true, message: "Authorized." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, message: "Unauthorized!" });
    }

    const user = await UserModel.findOne({ _id: userId });

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User not found!" });
    }

    return res.status(200).json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// export const logout = async (req, res) => {
//   try {
//     res.clearCookie("token", {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
//     });

//     return res.status(200).json({ success: true, message: "User logged out." });
//   } catch (e) {
//     return res.status(500).json({ success: false, message: e.message });
//   }
// };
