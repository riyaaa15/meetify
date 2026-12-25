import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: [true, "your username is required"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "your password is required"],
  },
  token: {
    type: String,
  },
});

const User = mongoose.model("User", userSchema);
export { User };
