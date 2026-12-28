import { User } from "../models/user.model.js";
import { Meeting } from "../models/meeting.model.js";
import bcrypt from "bcrypt";
import status from "http-status";
import crypto from "crypto";

export const signup = async (req, res) => {
  try {
    let { name, username, password } = req.body;
    if (!name || !username || !password) {
      return res
        .status(status.BAD_REQUEST)
        .json({ message: "Please provide name, username and password" });
    }

    const existingUser = await User.findOne({ username: username });
    if (existingUser) {
      return res
        .status(status.CONFLICT)
        .json({ message: "Username already exist" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name: name,
      username: username,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(status.CREATED).json({ message: "User registered" });
  } catch (e) {
    res.status(status.INTERNAL_SERVER_ERROR).json({ message: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(status.BAD_REQUEST)
        .json({ message: "Please provide username and password" });
    }
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(status.NOT_FOUND).json({ message: "User not found" });
    }

    const passCompare = await bcrypt.compare(password, user.password);
    if (passCompare) {
      const token = crypto.randomBytes(20).toString("hex");
      user.token = token;
      await user.save();
      return res.status(status.OK).json({ token: token });
    } else {
      return res
        .status(status.UNAUTHORIZED)
        .json({ message: "Invalid username or password" });
    }
  } catch (e) {
    res.status(status.INTERNAL_SERVER_ERROR).json({ message: e.message });
  }
};

export const addToHistory = async (req, res) => {
  try {
    const { token, meeting_code } = req.body;
    if (!token || !meeting_code) {
      return res
        .status(status.BAD_REQUEST)
        .json({ message: "Please provide token and meeting code " });
    }

    const user = await User.findOne({ token });
    if (!user) {
      return res.status(status.UNAUTHORIZED).json({ message: "Invalid token" });
    }

    const newMeeting = new Meeting({
      user_id: user.username,
      meetingCode: meeting_code,
    });

    await newMeeting.save();
    return res
      .status(status.CREATED)
      .json({ message: "Added code to history" });
  } catch (e) {
    return res
      .status(status.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};

export const getUserHistory = async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) {
      return res
        .status(status.BAD_REQUEST)
        .json({ message: "please provide token" });
    }

    const user = await User.findOne({ token });
    if (!user) {
      return res.status(status.UNAUTHORIZED).json({ message: "Invalid token" });
    }

    const allMeetings = await Meeting.find({ user_id: user.username });
    return res.status(status.OK).json({ allMeetings: allMeetings });
  } catch (e) {
    return res
      .status(status.INTERNAL_SERVER_ERROR)
      .json({ message: e.message });
  }
};
