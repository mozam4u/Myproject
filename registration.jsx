// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from "axios";
// import toast from 'react-hot-toast';
// // import './register.css'; // Optional: create a separate CSS file for register styles

// const Register = () => {
//   const initialUser = {
//     fname: "",
//     lname: "",
//     email: "",
//     password: "",
//     role: "User", // Default to "User"
//   };

//   const [user, setUser] = useState(initialUser);
//   const navigate = useNavigate();

//   // Handle input
//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   // Validate inputs
//   const validate = () => {
//     let valid = true;

//     // First name validation
//     const nameRegex = /^[A-Za-z]+$/;
//     if (!user.fname.trim()) {
//       toast.error("First name is required");
//       valid = false;
//     } else if (!nameRegex.test(user.fname.trim())) {
//       toast.error("First name must contain only letters");
//       valid = false;
//     }

//     // Last name validation
//     if (!user.lname.trim()) {
//       toast.error("Last name is required");
//       valid = false;
//     } else if (!nameRegex.test(user.lname.trim())) {
//       toast.error("Last name must contain only letters");
//       valid = false;
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!user.email.trim()) {
//       toast.error("Email is required");
//       valid = false;
//     } else if (!emailRegex.test(user.email)) {
//       toast.error("Enter a valid email");
//       valid = false;
//     }

//     // Password validation
//     const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
//     if (!user.password.trim()) {
//       toast.error("Password is required");
//       valid = false;
//     } else if (!passwordRegex.test(user.password)) {
//       toast.error("Password must be at least 6 chars with letters, numbers & special char");
//       valid = false;
//     }

//     return valid;
//   };

//   // Submit registration form
//   const submitForm = async (e) => {
//     e.preventDefault();

//     if (!validate()) return; // Stop if invalid

//     try {
//       const response = await axios.post("http://localhost:8000/api/register", user);
//       toast.success(response.data.msg, { position: "top-right" });
//       navigate("/login"); // Redirect to login page after successful registration
//     } catch (error) {
//       console.error(error);
//       toast.error("Something went wrong!", { position: "top-right" });
//     }
//   };

//   return (
//     <div className='registerPage'>
//       <h3>Register</h3>
//       <form className='registerForm' onSubmit={submitForm}>
//         {/* First Name */}
//         <div className="inputGroup">
//           <label htmlFor="fname">First Name</label>
//           <input
//             type="text"
//             id="fname"
//             name="fname"
//             value={user.fname}
//             onChange={inputHandler}
//             autoComplete="off"
//             placeholder="First name"
//           />
//         </div>

//         {/* Last Name */}
//         <div className="inputGroup">
//           <label htmlFor="lname">Last Name</label>
//           <input
//             type="text"
//             id="lname"
//             name="lname"
//             value={user.lname}
//             onChange={inputHandler}
//             autoComplete="off"
//             placeholder="Last name"
//           />
//         </div>

//         {/* Email */}
//         <div className="inputGroup">
//           <label htmlFor="email">Email</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={user.email}
//             onChange={inputHandler}
//             autoComplete="off"
//             placeholder="Email"
//           />
//         </div>

//         {/* Password */}
//         <div className="inputGroup">
//           <label htmlFor="password">Password</label>
//           <input
//             type="password"
//             id="password"
//             name="password"
//             value={user.password}
//             onChange={inputHandler}
//             autoComplete="off"
//             placeholder="Password"
//           />
//         </div>

//         {/* Role */}
//         <div className="inputGroup">
//           <label htmlFor="role">Role</label>
//           <select
//             id="role"
//             name="role"
//             value={user.role}
//             onChange={inputHandler}
//           >
//             <option value="User">User</option>
//             <option value="Admin">Admin</option>
//           </select>
//         </div>

//         {/* Submit */}
//         <div className="inputGroup">
//           <button type="submit">Register</button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Register;
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from "axios";
// import toast from 'react-hot-toast';

// import './register.css';

// const Register = () => {
//   const initialUser = { fname: "", lname: "", email: "", password: "", role: "User" };
//   const [user, setUser] = useState(initialUser);
//   const navigate = useNavigate();

//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   const validate = () => {
//     let valid = true;
//     const nameRegex = /^[A-Za-z]+$/;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

//     if (!user.fname.trim() || !nameRegex.test(user.fname)) {
//       toast.error("First name is required and must contain only letters");
//       valid = false;
//     }
//     if (!user.lname.trim() || !nameRegex.test(user.lname)) {
//       toast.error("Last name is required and must contain only letters");
//       valid = false;
//     }
//     if (!user.email.trim() || !emailRegex.test(user.email)) {
//       toast.error("Enter a valid email");
//       valid = false;
//     }
//     if (!user.password.trim() || !passwordRegex.test(user.password)) {
//       toast.error("Password must be at least 6 chars with letters, numbers & special char");
//       valid = false;
//     }

//     return valid;
//   };

//   const submitForm = async (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     try {
//       const response = await axios.post("http://localhost:7000/api/register", user);
//       toast.success(response.data.msg);
//       navigate("/login");
//     } catch (error) {
//       toast.error("Something went wrong!");
//     }
//   };

//   return (
//     <div className="registerPage">
//       <h3>Register</h3>
//       <form onSubmit={submitForm}>
//         <div className="inputGroup">
//           <label>First Name</label>
//           <input type="text" name="fname" value={user.fname} onChange={inputHandler} placeholder="First Name" />
//         </div>
//         <div className="inputGroup">
//           <label>Last Name</label>
//           <input type="text" name="lname" value={user.lname} onChange={inputHandler} placeholder="Last Name" />
//         </div>
//         <div className="inputGroup">
//           <label>Email</label>
//           <input type="email" name="email" value={user.email} onChange={inputHandler} placeholder="Email" />
//         </div>
//         <div className="inputGroup">
//           <label>Password</label>
//           <input type="password" name="password" value={user.password} onChange={inputHandler} placeholder="Password" />
//         </div>
//         <div className="inputGroup">
//           <label>Role</label>
//           <select name="role" value={user.role} onChange={inputHandler}>
//             <option value="User">User</option>
//             <option value="Admin">Admin</option>
//           </select>
//         </div>
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// };

// export default Register;
// import React, { useState } from 'react';
// import {useNavigate } from 'react-router-dom';
// import axios from "axios";
// import toast from 'react-hot-toast';
// import './register.css'; // Use the CSS you provided, rename it as needed

// const Register = ({isPopup, onClose, onRegisterSuccess}) => {
//   const [user, setUser] = useState({
//     fname: "",
//     lname: "",
//     email: "",
//     password: "",
//     role: "User",
//   });

//   const navigate = useNavigate();

//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   const validate = () => {
//     let valid = true;

//    const nameRegex = /^[A-Za-z]+$/;

//     if (!user.fname.trim()) {
//       toast.error("First name is required");
//       valid = false;
//     } else if (!nameRegex.test(user.fname.trim())) {
//       toast.error("First name must contain only letters");
//       valid = false;
//     }

//     if (!user.lname.trim()) {
//       toast.error("Last name is required");
//       valid = false;
    
//      } else if (!nameRegex.test(user.lname.trim())) {
//           toast.error("Last name must contain only letters");
//           valid = false;
//         }
    

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!user.email.trim() || !emailRegex.test(user.email)) {
//       toast.error("Valid email is required");
//       valid = false;
//     }

//    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
//     if (!user.password.trim()) {
//       toast.error("Password is required");
//       valid = false;
//     } else if (!passwordRegex.test(user.password)) {
//       toast.error("Password must be at least 6 chars with letters, numbers & special char");
//       valid = false;
//     }
// if (!user.role) {
//   toast.error("Please select a role");
//   valid = false;
// }

//     return valid;
//   };


  
//   const submitForm = async (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     try {
//       const res = await axios.post("http://localhost:8000/api/register", user);
      
//       toast.success(res.data.msg || "Registered successfully");
//       navigate("/login");
//     } catch (err) {
//       console.error(err);
//       toast.error("Registration failed");
//     }
//   };

//   return (
// <div className="modalBackdrop">
//     <div className="registerModal">
//       {isPopup && (
//         <button className="closeButton" onClick={onClose}>×</button>
//       )}

    
    
//     <div className="addUser">

      
      
//       <h3>Register</h3>
//       <form className="addUserForm" onSubmit={submitForm}>
//         <div className="inputGroup">
//           <label>First Name</label>
//           <input type="text" name="fname" value={user.fname} onChange={inputHandler} placeholder="Enter First Name" />
//         </div>

//         <div className="inputGroup">
//           <label>Last Name</label>
//           <input type="text" name="lname" value={user.lname} onChange={inputHandler} placeholder="Enter Last Name" />
//         </div>

//         <div className="inputGroup">
//           <label>Email</label>
//           <input type="email" name="email" value={user.email} onChange={inputHandler} placeholder="Enter Email" />
//         </div>

//         <div className="inputGroup">
//           <label>Password</label>
//           <input type="password" name="password" value={user.password} onChange={inputHandler} placeholder="Enter Password" />
//         </div>

//         <div className="inputGroup">
//           <label>Role</label>
//           <select name="role" value={user.role} onChange={inputHandler}>
//   <option value="Admin">Admin</option>   {/* Capital A */}
//   <option value="User">User</option>     {/* Capital U */}
//   <option value="Public">Public</option> {/* Capital P */}
//           </select>
//         </div>

//         <div className="inputGroup">
//           <button type="submit">Register</button>
//         </div>
//       </form>
//     </div>
   

//     </div>
//     </div>
//   );
// };

// export default Register;
import React, { useState } from 'react';
import axios from "axios";
import toast from 'react-hot-toast';
import './register.css';

const Register = ({ isPopup, onClose, onRegisterSuccess }) => {
  const [user, setUser] = useState({
    fname: "",
    lname: "",
    email: "",
    password: "",
    role: "User",
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const validate = () => {
    let valid = true;
    const nameRegex = /^[A-Za-z]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (!user.fname.trim() || !nameRegex.test(user.fname)) {
      toast.error("First name is required and must contain only letters");
      valid = false;
    }
    if (!user.lname.trim() || !nameRegex.test(user.lname)) {
      toast.error("Last name is required and must contain only letters");
      valid = false;
    }
    if (!user.email.trim() || !emailRegex.test(user.email)) {
      toast.error("Enter a valid email");
      valid = false;
    }
    if (!user.password.trim() || !passwordRegex.test(user.password)) {
      toast.error("Password must be at least 6 chars with letters, numbers & special char");
      valid = false;
    }

    return valid;
  };

  const submitForm = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const response = await axios.post("http://localhost:8000/api/register", user);
      toast.success(response.data.msg);
      onRegisterSuccess?.();
    } catch (error) {
      toast.error("Registration failed");
    }
  };

  return (
    <div className="modalBackdrop">
      <div className="registerModal">
        {isPopup && (
          <button className="closeButton" onClick={onClose}>×</button>
        )}
        <h3>Register</h3>
        <form onSubmit={submitForm}>
          <div className="inputGroup">
            <label>First Name</label>
            <input type="text" name="fname" value={user.fname} onChange={inputHandler} placeholder="First Name" />
          </div>
          <div className="inputGroup">
            <label>Last Name</label>
            <input type="text" name="lname" value={user.lname} onChange={inputHandler} placeholder="Last Name" />
          </div>
          <div className="inputGroup">
            <label>Email</label>
            <input type="email" name="email" value={user.email} onChange={inputHandler} placeholder="Email" />
          </div>
          <div className="inputGroup">
            <label>Password</label>
            <input type="password" name="password" value={user.password} onChange={inputHandler} placeholder="Password" />
          </div>
          <div className="inputGroup">
            <label>Role</label>
            <select name="role" value={user.role} onChange={inputHandler}>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
              <option value="Public">Public</option>
            </select>
          </div>
          <div className="inputGroup">
            <button type="submit">Register</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
