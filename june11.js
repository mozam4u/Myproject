// import express from "express";
// import { create, getAll, getOne, update ,deleteUser,register,login } from "../controller/userController.js";


// const route = express.Router();

// route.post("/create", create);

// route.get("/getall", getAll);

// route.get("/getone/:id", getOne);

// route.put("/update/:id", update);

// route.delete("/delete/:id" , deleteUser);

// route.post("/register", register);

// route.post("/login", login);







// // route.post("/login", login);

// // route.post("/signup", signup);

// // route.post("/logout", logout);






// export default route;

import express from "express";
import {
  create,
  getAll,
  getOne,
  update,
  deleteUser,
  register,
   getOwnData


} from "../controller/userController.js";
import { login } from "../controller/userController.js";
import { verifyToken } from "../middleware/verifyToken.js";



const route = express.Router();

route.post("/create", create);
// route.get("/getall", getAll);
route.get('/getall', verifyToken, getAll);

route.get("/getone/:id", getOne);
route.put("/update/:id", update);
route.delete("/delete/:id", deleteUser);
route.post("/register", register);
route.post("/login", login);
route.get("/me", verifyToken, getOwnData);



export default route;
