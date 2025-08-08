

export const sayHello = async(req, res) =>{
    // res.json({ message: "Hello World from controller!" });
    return res.status(200).json({ msg:  "Hello World from controller!" });
  };
  
--
import User from "../model/userModel.js";
// // // import bcryptjs from 'bcryptjs';
// // // import generateVerificationCode from '../utils/generateVerificationCode.js'

// // // export const signup = async (req, res) => {
// // //     const {email ,password} =req.body;
// // // try{

// // //     if (!email || !password){
// // //         throw new Error('All fields are required')
// // //     }
// // // const userAlreadyExists =await  User.findOne({email});
// // // if (userAlreadyExists){
// // //     return res.status(400).json({success:false,message:'user already exits'});
// // // }
// // // const hashPassword =await bcryptjs.hash(password,10)
// // // const verificationToken=Math.floor(10000 + Math.random() * 90000).toString;
// // // const user =new User({
// // //     email,
// // //     password: hashPassword,
// // //     verificationToken,
// // // })
// // // }catch(error)
// // // {
// // //     res.status(400).json({success:false,message:error.message})

// // // }



// // // }

// // // export const login= async (req, res) => {
// // //     res.send('login route');
    
// // // }

// // // export const logout = async (req, res) => {
// // //     res.send('logout route');
    
// // // }


// // export const create = async (req, res) => {
// //     try {
// //         const userData = new User(req.body);
// //         if (!userData) {
// //             return res.status(404).json({ msg: "User data not found" });
// //         }

// //         // validate field
        
// //         const savedData = await userData.save();
// //         res.status(200).json(savedData);

// //     } catch (error) {
// //         res.status(500).json({ error: error })
// //      }
// // }





// // export const getAll = async (req, res) => {
// //     try {
// //         const userData = await User.find();
// //         if (!userData) {
// //             return res.status(404).json({ msg: "User data not found" });
// //         }
// //         res.status(200).json(userData);

// //     } catch (error) {
// //         res.status(500).json({ error: error })
// //     }

// // }
// // export const getOne = async (req, res) => {
// //     try {
// //         const id = req.params.id;
// //         const userExist = await User.findById(id);
// //         if (!userExist) {
// //             return res.status(404).json({ msg: "User not found" });
// //         }
// //         res.status(200).json(userExist);

// //     } catch (error) {
// //         res.status(500).json({ error: error })

// //     }
// // }
// // export const update = async (req, res) => {

// //     try {
// //         const id = req.params.id;
// //         const userExist = await User.findById(id);

// //         if (!userExist) {
// //             return res.status(401).json({ msg: "User not found" });
// //         }
// //         const updatedData = await User.findByIdAndUpdate(id, req.body, { new: true });
// //         res.status(200).json(updatedData)
// //     } catch (error) {
// //         res.status(500).json({ error: error });
// //     }
// // }

// // export const deleteUser =async (req,res)=>{
// //     try{
// //         const id =req.params.id;
// //         const userExist =await User.findById(id);
// //         if(!userExist){
// //             return res.status(404).json({msg:"User not found"})
// //         }
// //         await User.findByIdAndDelete(id);
// //         res.status(200).json({msg:"User deleted successfully"})

// //     }catch(error){
// //         res.status(500).json({error:error});
// //     }
// // }

 import User from "../model/userModel.js";
import { validateUserData } from "../utils/validation.js"; // Import the validation utility

// // // Create a new user
// // // export const create = async (req, res) => {
// //     try {
// //         // Validate user data
// //         const errors = validateUserData(req.body);
// //         if (errors.length > 0) {
// //             return res.status(400).json({ errors });
// //         }

// //         const userData = new User(req.body);

// //         // Save user data to the database
// //         const savedData = await userData.save();
// //         res.status(200).json(savedData);

// //     } catch (error) {
// //         res.status(500).json({ error: error.message });
// //     }
// // };
// //  export const create = async (req, res) => {
// //     try {
// //         // Validate user data
// //         const errors = validateUserData(req.body);
// //         if (errors.length > 0) {
// //             return res.status(400).json({ errors });
// //         }

// //         // Set role if not provided, defaulting to 'Public'
// //         const userData = new User({
// //             ...req.body,
// //             role: req.body.role || 'Public'  // Ensure the role is set
// //         });

// //         // Save user data to the database
// //         const savedData = await userData.save();
// //         res.status(200).json(savedData);

// //     } catch (error) {
// //         res.status(500).json({ error: error.message });
// //     }
// // };
export const create = async (req, res) => {
    try {
        // Validate user data
        const errors = validateUserData(req.body);
        if (errors.length > 0) {
            return res.status(400).json({ errors });
        }

        // Set role if not provided, defaulting to 'Public'
        // const userData = new User({
        //     ...req.body,
        //     role: req.body.role || 'Public'  // Ensure the role is set
        // });
        const userData = new User(req.body);  // Don't override role manually


        // Save user data to the database
        const savedData = await userData.save();

        // Send saved data as response
        res.status(200).json(savedData);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};



// Get all users
export const getAll = async (req, res) => {
    try {
        const userData = await User.find();
        if (!userData || userData.length === 0) {
            return res.status(404).json({ msg: "User data not found" });
        }
        res.status(200).json(userData);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get a single user by ID
export const getOne = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ msg: "User not found" });
        }
        res.status(200).json(userExist);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update a user by ID
export const update = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(401).json({ msg: "User not found" });
        }

        // Validate user data
        const errors = validateUserData(req.body);
        if (errors.length > 0) {
            return res.status(400).json({ errors });
        }

        // Update user data
        const updatedData = await User.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json(updatedData);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete a user by ID
export const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ msg: "User not found" });
        }

        await User.findByIdAndDelete(id);
        res.status(200).json({ msg: "User deleted successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
const validateUserData = (data) => {
    const errors = [];

    if (!data.fname) errors.push("First name is required");
    if (!data.lname) errors.push("Last name is required");
    if (!data.email) errors.push("Email is required");
    if (!data.password) errors.push("Password is required");

    // Optional: Validate role if provided
    if (data.role !== undefined && data.role !== '' && !['Admin', 'User', 'Public'].includes(data.role)) {
        errors.push("Invalid role");
    }
    

    return errors;
}

//Create user
// export const create = async (req, res) => {
//     try {
//         // Validate user data
//         const errors = validateUserData(req.body);
//         if (errors.length > 0) {
//             return res.status(400).json({ errors });
//         }

//         // 🔥 Fix: If role is missing/empty, set default Public
//         if (!req.body.role || !['Admin', 'User', 'Public'].includes(req.body.role)) {
//             req.body.role = 'Public';
//         }

//         // Save user data
//         const userData = new User(req.body);
//         const savedData = await userData.save();

//         // res.status(200).json(savedData);
//         res.status(200).json({ msg: "User created successfully", user: savedData });


//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };


// // Get all users
// export const getAll = async (req, res) => {
//     try {
//         const userData = await User.find();
//         if (!userData || userData.length === 0) {
//             return res.status(404).json({ msg: "User data not found" });
//         }
//         res.status(200).json(userData);

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// // Get a single user by ID
// export const getOne = async (req, res) => {
//     try {
//         const id = req.params.id;
//         const userExist = await User.findById(id);
//         if (!userExist) {
//             return res.status(404).json({ msg: "User not found" });
//         }
//         res.status(200).json(userExist);

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// Update a user by ID
// export const update = async (req, res) => {
//     try {
//         const id = req.params.id;
//         const userExist = await User.findById(id);
//         if (!userExist) {
//             return res.status(404).json({ msg: "User not found" });
//         }

//         // Validate user data
//         const errors = validateUserData(req.body);
//         if (errors.length > 0) {
//             return res.status(400).json({ errors });
//         }

//         const updatedData = await User.findByIdAndUpdate(id, req.body, { new: true });
//         res.status(200).json(updatedData);

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// // Delete a user by ID
// export const deleteUser = async (req, res) => {
//     try {
//         const id = req.params.id;
//         const userExist = await User.findById(id);
//         if (!userExist) {
//             return res.status(404).json({ msg: "User not found" });
//         }

//         await User.findByIdAndDelete(id);
//         res.status(200).json({ msg: "User deleted successfully" });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };