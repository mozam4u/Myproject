// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   firstname: String,

//   lastname: String,
//   email: { type: String, unique: true },

//   password: String,
  
//   role: { type: String, enum: ['private', 'admin'], default: 'private' }
// });

// module.exports = mongoose.model('User1', userSchema);
// const mongoose = require('mongoose');

// const userAuthSchema = new mongoose.Schema({
//   firstname: String,
//   lastname: String,
//   email: { type: String, unique: true },
//   password: String,
//   role: { type: String, enum: ['private', 'admin'], default: 'private' }
// });

// module.exports = mongoose.model('User1', userAuthSchema);
import mongoose from "mongoose";

const userAuthSchema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["private", "admin"], default: "private" },
});

const User1 = mongoose.model("User1", userAuthSchema);
export default User1;
