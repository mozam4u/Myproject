// const mongoose = require('mongoose');
// const userSchema = new mongoose.Schema({
//   firstname: String,
//   lastname: String,
//   email: { type: String, unique: true },
//   password: String,
//   role: { type: String, default: 'private' } // 'private' or 'admin'
// });
// module.exports = mongoose.model('User', userSchema);
// const mongoose = require('mongoose');

// const userProfileSchema = new mongoose.Schema({
//   firstname: String,
//   lastname: String,
//   email: { type: String, unique: true },
//   password: String,
//   role: { type: String, default: 'private' } // 'private' or 'admin'
// });

// module.exports = mongoose.model('User', userProfileSchema);
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fname: String,
  lname: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "public" },
});

const User = mongoose.model("User", userSchema);
export default User;
