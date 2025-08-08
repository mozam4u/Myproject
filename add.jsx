// // import React, { useState } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import axios from "axios";
// // import "./add.css";
// // import toast from 'react-hot-toast';

// // const Add = () => {
// //   // const initialUser = {
// //   //   fname: "",
// //   //   lname: "",
// //   //   email: "",
// //   //   password: "",
// //   //   role: "User" // Default to 'user'

// //   // };
// //   const initialUser = {
// //     fname: "",
// //     lname: "",
// //     email: "",
// //     password: "",
// //     role: "Public" // ✅ default to capital "Public"
// //   };
  

// //   const [user, setUser] = useState(initialUser);
// //   const navigate = useNavigate();

// //   // ✅ Handle input
// //   const inputHandler = (e) => {
// //     const { name, value } = e.target;
// //     setUser({ ...user, [name]: value });
// //   };

// //   // ✅ Validate with popup messages only
// //   const validate = () => {
// //     let valid = true;

// //     // Name: only letters (a-z, A-Z)
// //     const nameRegex = /^[A-Za-z]+$/;

// //     if (!user.fname.trim()) {
// //       toast.error("First name is required");
// //       valid = false;
// //     } else if (!nameRegex.test(user.fname.trim())) {
// //       toast.error("First name must contain only letters");
// //       valid = false;
// //     }

// //     if (!user.lname.trim()) {
// //       toast.error("Last name is required");
// //       valid = false;
// //     } else if (!nameRegex.test(user.lname.trim())) {
// //       toast.error("Last name must contain only letters");
// //       valid = false;
// //     }

// //     // Email
// //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //     if (!user.email.trim()) {
// //       toast.error("Email is required");
// //       valid = false;
// //     } else if (!emailRegex.test(user.email)) {
// //       toast.error("Enter a valid email");
// //       valid = false;
// //     }

// //     // Password: min 6, letters, numbers, special char
// //     const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
// //     if (!user.password.trim()) {
// //       toast.error("Password is required");
// //       valid = false;
// //     } else if (!passwordRegex.test(user.password)) {
// //       toast.error("Password must be at least 6 chars with letters, numbers & special char");
// //       valid = false;
// //     }
// // // Role
// // if (!user.role) {
// //   toast.error("Please select a role");
// //   valid = false;
// // }

// //     return valid;
// //   };

// //   // ✅ Submit
// //   const submitForm = async (e) => {
// //     e.preventDefault();

// //     if (!validate()) return; // Stop if invalid

// //     try {
// //       const response = await axios.post("http://localhost:8000/api/create", user);
// //       toast.success(response.data.msg, { position: "top-right" });
// //       navigate("/users");
// //     } catch (error) {
// //       console.error(error);
// //       toast.error("Something went wrong!", { position: "top-right" });
// //     }
// //   };

// //   return (
// //     <div className='addUser'>
// //       <h3>Add New User</h3>
// //       <form className='addUserForm' onSubmit={submitForm}>
// //         {/* First Name */}
// //         <div className="inputGroup">
// //           <label htmlFor="fname">First Name</label>
// //           <input
// //             type="text"
// //             id="fname"
// //             name="fname"
// //             value={user.fname}
// //             onChange={inputHandler}
// //             autoComplete="off"
// //             placeholder="First name"
// //           />
// //         </div>

// //         {/* Last Name */}
// //         <div className="inputGroup">
// //           <label htmlFor="lname">Last Name</label>
// //           <input
// //             type="text"
// //             id="lname"
// //             name="lname"
// //             value={user.lname}
// //             onChange={inputHandler}
// //             autoComplete="off"
// //             placeholder="Last name"
// //           />
// //         </div>

// //         {/* Email */}
// //         <div className="inputGroup">
// //           <label htmlFor="email">Email</label>
// //           <input
// //             type="email"
// //             id="email"
// //             name="email"
// //             value={user.email}
// //             onChange={inputHandler}
// //             autoComplete="off"
// //             placeholder="Email"
// //           />
// //         </div>

// //         {/* Password */}
// //         <div className="inputGroup">
// //           <label htmlFor="password">Password</label>
// //           <input
// //             type="password"
// //             id="password"
// //             name="password"
// //             value={user.password}
// //             onChange={inputHandler}
// //             autoComplete="off"
// //             placeholder="Password"
// //           />
// //         </div>
// //         <div className="inputGroup">
// //           <label htmlFor="role">Role</label>
// //           { <select
// //   id="role"
// //   name="role"
// //   value={user.role}
// //   onChange={inputHandler}
// // >
// //   <option value="">-- Select Role --</option>
// //   <option value="Admin">Admin</option>   {/* Capital A */}
// //   <option value="User">User</option>     {/* Capital U */}
// //   <option value="Public">Public</option> {/* Capital P */}
// // </select> 
// // }

// // </div>

// //         {/* Submit */}
// //         <div className="inputGroup">
// //           <button type="submit">ADD USER</button>
// //         </div>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Add;
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from "axios";
// import "./add.css";
// import toast from 'react-hot-toast';

// const Add = () => {
//   // const initialUser = {
//   //   fname: "",
//   //   lname: "",
//   //   email: "",
//   //   password: "",
//   //   role: "User" // Default to 'user'

//   // };
//   const initialUser = {
//     fname: "",
//     lname: "",
//     email: "",
//     password: "",
//     role: "Public" // ✅ default to capital "Public"
//   };
  

//   const [user, setUser] = useState(initialUser);
//   const navigate = useNavigate();

//   // ✅ Handle input
//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   // ✅ Validate with popup messages only
//   const validate = () => {
//     let valid = true;

//     // Name: only letters (a-z, A-Z)
//     const nameRegex = /^[A-Za-z]+$/;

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
//     } else if (!nameRegex.test(user.lname.trim())) {
//       toast.error("Last name must contain only letters");
//       valid = false;
//     }

//     // Email
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!user.email.trim()) {
//       toast.error("Email is required");
//       valid = false;
//     } else if (!emailRegex.test(user.email)) {
//       toast.error("Enter a valid email");
//       valid = false;
//     }

//     // Password: min 6, letters, numbers, special char
//     const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
//     if (!user.password.trim()) {
//       toast.error("Password is required");
//       valid = false;
//     } else if (!passwordRegex.test(user.password)) {
//       toast.error("Password must be at least 6 chars with letters, numbers & special char");
//       valid = false;
//     }
// // Role
// if (!user.role) {
//   toast.error("Please select a role");
//   valid = false;
// }

//     return valid;
//   };

//   // ✅ Submit
//   const submitForm = async (e) => {
//     e.preventDefault();

//     if (!validate()) return; // Stop if invalid

//     try {
//       const response = await axios.post("http://localhost:8000/api/create", user);
//       toast.success(response.data.msg, { position: "top-right" });
//       navigate("/users");
//     } catch (error) {
//       console.error(error);
//       toast.error("Something went wrong!", { position: "top-right" });
//     }
//   };

//   return (
//     <div className='addUser'>
//       <h3>Add New User</h3>
//       <form className='addUserForm' onSubmit={submitForm}>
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
//         <div className="inputGroup">
//           <label htmlFor="role">Role</label>
//           { <select
//   id="role"
//   name="role"
//   value={user.role}
//   onChange={inputHandler}
// >
//   <option value="">-- Select Role --</option>
//   <option value="Admin">Admin</option>   {/* Capital A */}
//   <option value="User">User</option>     {/* Capital U */}
//   <option value="Public">Public</option> {/* Capital P */}
// </select> 
// }

// </div>

//         {/* Submit */}
//         <div className="inputGroup">
//           <button type="submit">ADD USER</button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Add
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import "./add.css";
import toast from 'react-hot-toast';

const Add = () => {
  
  const initialUser = {
    fname: "",
    lname: "",
    email: "",
    password: "",
    role: "Public" // ✅ default to capital "Public"
  };
  

  const [user, setUser] = useState(initialUser);
  const navigate = useNavigate();

  // ✅ Handle input
  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  // ✅ Validate with popup messages only
  const validate = () => {
    let valid = true;

    // Name: only letters (a-z, A-Z)
    const nameRegex = /^[A-Za-z]+$/;

    if (!user.fname.trim()) {
      toast.error("First name is required");
      valid = false;
    } else if (!nameRegex.test(user.fname.trim())) {
      toast.error("First name must contain only letters");
      valid = false;
    }

    if (!user.lname.trim()) {
      toast.error("Last name is required");
      valid = false;
    } else if (!nameRegex.test(user.lname.trim())) {
      toast.error("Last name must contain only letters");
      valid = false;
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!user.email.trim()) {
      toast.error("Email is required");
      valid = false;
    } else if (!emailRegex.test(user.email)) {
      toast.error("Enter a valid email");
      valid = false;
    }

    // Password: min 6, letters, numbers, special char
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (!user.password.trim()) {
      toast.error("Password is required");
      valid = false;
    } else if (!passwordRegex.test(user.password)) {
      toast.error("Password must be at least 6 chars with letters, numbers & special char");
      valid = false;
    }
// Role
if (!user.role) {
  toast.error("Please select a role");
  valid = false;
}

    return valid;
  };

  // ✅ Submit
  const submitForm = async (e) => {
    e.preventDefault();

    if (!validate()) return; // Stop if invalid

    try {
      const response = await axios.post("http://localhost:8000/api/create", user);
      toast.success(response.data.msg, { position: "top-right" });
      navigate("/users");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!", { position: "top-right" });
    }
  };

  return (
    <div className='addUser'>
      <h3>Add New User</h3>
      <form className='addUserForm' onSubmit={submitForm}>
        {/* First Name */}
        <div className="inputGroup">
          <label htmlFor="fname">First Name</label>
          <input
            type="text"
            id="fname"
            name="fname"
            value={user.fname}
            onChange={inputHandler}
            autoComplete="off"
            placeholder="First name"
          />
        </div>

        {/* Last Name */}
        <div className="inputGroup">
          <label htmlFor="lname">Last Name</label>
          <input
            type="text"
            id="lname"
            name="lname"
            value={user.lname}
            onChange={inputHandler}
            autoComplete="off"
            placeholder="Last name"
          />
        </div>

        {/* Email */}
        <div className="inputGroup">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={user.email}
            onChange={inputHandler}
            autoComplete="off"
            placeholder="Email"
          />
        </div>

        {/* Password */}
        <div className="inputGroup">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={user.password}
            onChange={inputHandler}
            autoComplete="off"
            placeholder="Password"
          />
        </div>
        <div className="inputGroup">
          <label htmlFor="role">Role</label>
          { <select
  id="role"
  name="role"
  value={user.role}
  onChange={inputHandler}
>
  <option value="">-- Select Role --</option>
  <option value="Admin">Admin</option>   {/* Capital A */}
  <option value="User">User</option>     {/* Capital U */}
  <option value="Public">Public</option> {/* Capital P */}
</select> 
}

</div>

        {/* Submit */}
        <div className="inputGroup">
          <button type="submit">ADD USER</button>
        </div>
      </form>
    </div>
  );
};

export default Add;
