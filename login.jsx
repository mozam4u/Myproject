// // // import React, { useState } from 'react';
// // // import { useNavigate } from 'react-router-dom';
// // // import axios from "axios";
// // // import toast from 'react-hot-toast';
// // // // import './login.css'; // Optional: create a separate CSS file for login styles

// // // const Login = () => {
// // //   const initialUser = {
// // //     email: "",
// // //     password: "",
// // //   };

// // //   const [user, setUser] = useState(initialUser);
// // //   const navigate = useNavigate();

// // //   // Handle input
// // //   const inputHandler = (e) => {
// // //     const { name, value } = e.target;
// // //     setUser({ ...user, [name]: value });
// // //   };

// // //   // Validate inputs
// // //   const validate = () => {
// // //     let valid = true;

// // //     // Email
// // //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// // //     if (!user.email.trim()) {
// // //       toast.error("Email is required");
// // //       valid = false;
// // //     } else if (!emailRegex.test(user.email)) {
// // //       toast.error("Enter a valid email");
// // //       valid = false;
// // //     }

// // //     // Password
// // //     if (!user.password.trim()) {
// // //       toast.error("Password is required");
// // //       valid = false;
// // //     }

// // //     return valid;
// // //   };

// // //   // Submit login form
// // //   const submitForm = async (e) => {
// // //     e.preventDefault();

// // //     if (!validate()) return; // Stop if invalid

// // //     try {
// // //       const response = await axios.post("http://localhost:8000/api/login", user);
// // //       toast.success(response.data.msg, { position: "top-right" });
// // //       navigate("/homepage"); // Navigate to homepage after successful login
// // //     } catch (error) {
// // //       console.error(error);
// // //       toast.error("Invalid credentials or something went wrong!", { position: "top-right" });
// // //     }
// // //   };

// // //   return (
// // //     <div className='loginPage'>
// // //       <h3>Login</h3>
// // //       <form className='loginForm' onSubmit={submitForm}>
// // //         {/* Email */}
// // //         <div className="inputGroup">
// // //           <label htmlFor="email">Email</label>
// // //           <input
// // //             type="email"
// // //             id="email"
// // //             name="email"
// // //             value={user.email}
// // //             onChange={inputHandler}
// // //             autoComplete="off"
// // //             placeholder="Email"
// // //           />
// // //         </div>

// // //         {/* Password */}
// // //         <div className="inputGroup">
// // //           <label htmlFor="password">Password</label>
// // //           <input
// // //             type="password"
// // //             id="password"
// // //             name="password"
// // //             value={user.password}
// // //             onChange={inputHandler}
// // //             autoComplete="off"
// // //             placeholder="Password"
// // //           />
// // //         </div>

// // //         {/* Submit */}
// // //         <div className="inputGroup">
// // //           <button type="submit">Login</button>
// // //         </div>
// // //       </form>
// // //     </div>
// // //   );
// // // };

// // // export default Login;
// // import React, { useState } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import axios from "axios";
// // import toast from 'react-hot-toast';

// // const Login = () => {
// //   const initialUser = { email: "", password: "" };
// //   const [user, setUser] = useState(initialUser);
// //   const navigate = useNavigate();

// //   const inputHandler = (e) => {
// //     const { name, value } = e.target;
// //     setUser({ ...user, [name]: value });
// //   };

// //   const validate = () => {
// //     let valid = true;
// //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //     if (!user.email.trim()) {
// //       toast.error("Email is required");
// //       valid = false;
// //     } else if (!emailRegex.test(user.email)) {
// //       toast.error("Enter a valid email");
// //       valid = false;
// //     }

// //     if (!user.password.trim()) {
// //       toast.error("Password is required");
// //       valid = false;
// //     }

// //     return valid;
// //   };

// //   const submitForm = async (e) => {
// //     e.preventDefault();

// //     if (!validate()) return;

// //     try {
// //       const response = await axios.post("http://localhost:7000/api/login", user);
// //       toast.success(response.data.msg);
// //       navigate("/homepage");
// //     } catch (error) {
// //       toast.error("Invalid credentials or something went wrong!");
// //     }
// //   };

// //   return (
// //     <div className="loginPage">
// //       <h3>Login</h3>
// //       <form onSubmit={submitForm}>
// //         <div className="inputGroup">
// //           <label>Email</label>
// //           <input type="email" name="email" value={user.email} onChange={inputHandler} placeholder="Email" />
// //         </div>
// //         <div className="inputGroup">
// //           <label>Password</label>
// //           <input type="password" name="password" value={user.password} onChange={inputHandler} placeholder="Password" />
// //         </div>
// //         <button type="submit">Login</button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Login;
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from "axios";
// import toast from 'react-hot-toast';
// import './login.css';  // Import the new CSS

// const Login = () => {
//   const initialUser = { email: "", password: "" };
//   const [user, setUser] = useState(initialUser);
//   const navigate = useNavigate();

//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   const validate = () => {
//     let valid = true;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!user.email.trim()) {
//       toast.error("Email is required");
//       valid = false;
//     } else if (!emailRegex.test(user.email)) {
//       toast.error("Enter a valid email");
//       valid = false;
//     }

//     if (!user.password.trim()) {
//       toast.error("Password is required");
//       valid = false;
//     }

//     return valid;
//   };

//   const submitForm = async (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     try {
//       const response = await axios.post("http://localhost:7000/api/login", user);
//       toast.success(response.data.msg);
//       navigate("/homepage");
//     } catch (error) {
//       toast.error("Invalid credentials or something went wrong!");
//     }
//   };

//   return (
//     <div className="loginPage">
//       <h3>Login</h3>
//       <form onSubmit={submitForm}>
//         <div className="inputGroup">
//           <label>Email</label>
//           <input type="email" name="email" value={user.email} onChange={inputHandler} placeholder="Email" />
//         </div>
//         <div className="inputGroup">
//           <label>Password</label>
//           <input type="password" name="password" value={user.password} onChange={inputHandler} placeholder="Password" />
//         </div>
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// export default Login;
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import styles from './Login.module.css'; // Import the module styles

// const Login = () => {
//   const initialUser = { email: "", password: "" };
//   const [user, setUser] = useState(initialUser);
//   const navigate = useNavigate();

//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   const validate = () => {
//     let valid = true;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!user.email.trim()) {
//       toast.error("Email is required");
//       valid = false;
//     } else if (!emailRegex.test(user.email)) {
//       toast.error("Enter a valid email");
//       valid = false;
//     }

//     if (!user.password.trim()) {
//       toast.error("Password is required");
//       valid = false;
//     }

//     return valid;
//   };

//   const submitForm = async (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     try {
//       const response = await axios.post("http://localhost:7000/api/login", user);
//       toast.success(response.data.msg);
//         localStorage.setItem("isLoggedIn", "true"); // ✅ Set login flag

//       navigate("/homepage");
//     } catch (error) {
//       toast.error("Invalid credentials or something went wrong!");
//     }
//   };

//   return (
//     <div className={styles.loginContainer}>
//       <div className={styles.loginPage}>
//         <h3>Login</h3>
//         <form className={styles.loginForm} onSubmit={submitForm}>
//           <div className={styles.inputGroup}>
//             <label>Email</label>
//             <input type="email" name="email" value={user.email} onChange={inputHandler} placeholder="Email" />
//           </div>
//           <div className={styles.inputGroup}>
//             <label>Password</label>
//             <input type="password" name="password" value={user.password} onChange={inputHandler} placeholder="Password" />
//           </div>
//           <button className={styles.loginButton} type="submit">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
// import React, { useState } from 'react';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import styles from './Login.module.css'; // CSS Module

// const Login = ({ onLoginSuccess, isPopup }) => {
//   const initialUser = { email: "", password: "" };
//   const [user, setUser] = useState(initialUser);

//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   const validate = () => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!user.email.trim()) {
//       toast.error("Email is required");
//       return false;
//     }
//     if (!emailRegex.test(user.email)) {
//       toast.error("Enter a valid email");
//       return false;
//     }
//     if (!user.password.trim()) {
//       toast.error("Password is required");
//       return false;
//     }
//     return true;
//   };

//   const submitForm = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     try {
//       const response = await axios.post("http://localhost:7000/api/login", user);
//       toast.success(response.data.msg);
//       onLoginSuccess(); // call the callback
//     } catch (error) {
//       toast.error("Invalid credentials or something went wrong!");
//     }
//   };

//   return (
//     <div className={styles.modalBackdrop}>
//       <div className={styles.loginModal}>
//         <h3>Login</h3>
//         <form onSubmit={submitForm}>
//           <div className={styles.inputGroup}>
//             <label>Email</label>
//             <input type="email" name="email" value={user.email} onChange={inputHandler} placeholder="Email" />
//           </div>
//           <div className={styles.inputGroup}>
//             <label>Password</label>
//             <input type="password" name="password" value={user.password} onChange={inputHandler} placeholder="Password" />
//           </div>
//           <button type="submit">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
// import React, { useState } from 'react';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import styles from './Login.module.css';
// import { useNavigate } from 'react-router-dom';



//   const Login = ({ onLoginSuccess, isPopup, onClose, onRegister }) => {

//     const navigate = useNavigate();


//   const initialUser = { email: "", password: "" };
//   const [user, setUser] = useState(initialUser);

//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

  

//   const validate = () => {
//      let valid = true;
// const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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
// return valid;
//   };

//   const submitForm = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     try {
//       const response = await axios.post("http://localhost:7000/api/login", user);
//       toast.success(response.data.msg);
//       onLoginSuccess(); // call success handler
//     } catch (error) {
//       toast.error("Invalid credentials or something went wrong!");
//     }
//   };

//   return (
//     <div className={styles.modalBackdrop}>
//       <div className={styles.loginModal}>
//         {isPopup && (
//           <button className={styles.closeButton} onClick={onClose}>×</button>
//         )}
//         <h3>Login</h3>
//         <form onSubmit={submitForm}>
//           <div className={styles.inputGroup}>
//             <label>Email</label>
//             <input type="email" name="email" value={user.email} onChange={inputHandler} placeholder="Email" />
//           </div>
//           <div className={styles.inputGroup}>
//             <label>Password</label>
//             <input type="password" name="password" value={user.password} onChange={inputHandler} placeholder="Password" />
//           </div>
//           <button type="submit">Login</button>
//           <button
//   type="button"
//   className={styles.registerButton}
//   onClick={() => navigate('/register')}
// >
//   Register
// </button>

//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import styles from './Login.module.css';

const Login = ({ onLoginSuccess, isPopup, onClose, onRegister }) => {
  const initialUser = { email: "", password: "" };
  const [user, setUser] = useState(initialUser);

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const validate = () => {
    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (!user.email.trim() || !emailRegex.test(user.email)) {
      toast.error("Valid email is required");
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
      const response = await axios.post("http://localhost:7000/api/login", user);
      toast.success(response.data.msg);
      onLoginSuccess(); // call success handler
    } catch (error) {
      toast.error("Invalid credentials or something went wrong!");
    }
  };

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.loginModal}>
        {isPopup && (
          <button className={styles.closeButton} onClick={onClose}>×</button>
        )}
        <h3>Login</h3>
        <form onSubmit={submitForm}>
          <div className={styles.inputGroup}>
            <label>Email</label>
            <input type="email" name="email" value={user.email} onChange={inputHandler} placeholder="Email" />
          </div>
          <div className={styles.inputGroup}>
            <label>Password</label>
            <input type="password" name="password" value={user.password} onChange={inputHandler} placeholder="Password" />
          </div>
          <button type="submit">Login</button>
          <button
            type="button"
            className={styles.registerButton}
            onClick={onRegister}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
