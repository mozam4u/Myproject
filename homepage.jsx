// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import './homepage.css';  // Link to CSS file

// const Homepage = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <>
//     {/* Homepage Body */}
//       <div className="homepage">
//         <h1>Welcome  to Home Page</h1>
//         <div className="home-buttons">
//           <Link to="/users" className="home-btn">View Users</Link>
//           <Link to="/add" className="home-btn">Add User</Link>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Homepage;
// import React, { useEffect } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import './homepage.css';

// const Homepage = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const isLoggedIn = localStorage.getItem("isLoggedIn");
//     if (!isLoggedIn) {
//       navigate("/login"); // Redirect to login if not authenticated
//     }
//   }, [navigate]);

//   return (
//     <div className="homepage">
//       <h1>Welcome to Home Page</h1>
//       <div className="home-buttons">
//         <Link to="/users" className="home-btn">View Users</Link>
//         <Link to="/add" className="home-btn">Add User</Link>
//       </div>
//     </div>
//   );
// };

// export default Homepage;

// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import './homepage.css';
// import Login from '../login/login'; // import Login component

// const Homepage = () => {
//   const [showLogin, setShowLogin] = useState(false);

//   useEffect(() => {
//     const isLoggedIn = localStorage.getItem("isLoggedIn");
//     if (!isLoggedIn) {
//       setShowLogin(true); // show login popup if not logged in
//     }
//   }, []);

//   const handleLoginSuccess = () => {
//     localStorage.setItem("isLoggedIn", "true");
//     setShowLogin(false); // hide login modal
//   };

//   return (
//     <>
//       {showLogin && <Login onLoginSuccess={handleLoginSuccess} isPopup={true} />}
//       <div className="homepage" style={{ filter: showLogin ? 'blur(3px)' : 'none' }}>
//         <h1>Welcome to Home Page</h1>
//         <div className="home-buttons">
//           <Link to="/users" className="home-btn">View Users</Link>
//           <Link to="/add" className="home-btn">Add User</Link>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Homepage;
// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import './homepage.css';
// import Login from '../login/login';

// const Homepage = () => {
//   const [showLogin, setShowLogin] = useState(false);

//   useEffect(() => {
//     const isLoggedIn = localStorage.getItem("isLoggedIn");
//     if (!isLoggedIn) {
//       setShowLogin(true);
//     }
//   }, []);

//   const handleLoginSuccess = () => {
//     localStorage.setItem("isLoggedIn", "true");
//     setShowLogin(false);
//   };

//   const handleLoginClose = () => {
//     setShowLogin(false); // just dismiss the modal
//   };

//   return (
//     <>
//       {showLogin && (
//         <Login
//           onLoginSuccess={handleLoginSuccess}
//           isPopup={true}
//           onClose={handleLoginClose}
//         />
//       )}
//       <div className="homepage" style={{ filter: showLogin ? 'blur(3px)' : 'none' }}>
//         <h1>Welcome to Home Page</h1>
//         <div className="home-buttons">
//           <Link to="/users" className="home-btn">View Users</Link>
//           <Link to="/add" className="home-btn">Add User</Link>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Homepage;
// import React, { useEffect, useState } from 'react';
// import './homepage.css';

// import Register from '../registartion/registration';
// import Login from '../login/login';

// const Homepage = () => {
//   const [showLogin, setShowLogin] = useState(false);
//   const [showRegister, setShowRegister] = useState(false);

//   useEffect(() => {
//     const isLoggedIn = localStorage.getItem("isLoggedIn");
//     if (!isLoggedIn) {
//       setShowLogin(true);
//     }
//   }, []);

//   const handleLoginSuccess = () => {
//     localStorage.setItem("isLoggedIn", "true");
//     setShowLogin(false);
//   };

//   const handleRegisterSuccess = () => {
//     setShowRegister(false);
//     setShowLogin(true); // show login after register
//   };

//   return (
//     <>
//       {showLogin && (
//         <Login
//           onLoginSuccess={handleLoginSuccess}
//           isPopup={true}
//           onClose={() => setShowLogin(false)}
//           onRegister={() => {
//             setShowLogin(false);
//             setShowRegister(true);
//           }}
//         />
//       )}

//       {showRegister && (
//         <Register
//           isPopup={true}
//           onClose={() => setShowRegister(false)}
//           onRegisterSuccess={handleRegisterSuccess}
//         />
//       )}

//       <div className="homepage" style={{ filter: showLogin || showRegister ? 'blur(3px)' : 'none' }}>
//         <h1>Welcome to Home Page</h1>
//         <div className="home-buttons">
//           <a href="/users" className="home-btn">View Users</a>
//           <a href="/add" className="home-btn">Add User</a>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Homepage;
import React, { useEffect, useState } from 'react';
import './homepage.css';
import Register from '../registartion/registration';
import Login from '../login/login';
import axios from 'axios';

const Homepage = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get('http://localhost:7000/api/check-auth', {
          withCredentials: true, // ensure cookies are sent
        });
        if (!res.data.isLoggedIn) {
          setShowLogin(true);
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        setShowLogin(true); // fallback to login
      }
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = () => {
    setShowLogin(false);
  };

  const handleRegisterSuccess = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  return (
    <>
      {showLogin && (
        <Login
          onLoginSuccess={handleLoginSuccess}
          isPopup={true}
          onClose={() => setShowLogin(false)}
          onRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {showRegister && (
        <Register
          isPopup={true}
          onClose={() => setShowRegister(false)}
          onRegisterSuccess={handleRegisterSuccess}
        />
      )}

      <div className="homepage" style={{ filter: showLogin || showRegister ? 'blur(3px)' : 'none' }}>
        <h1>Welcome to Home Page</h1>
        <div className="home-buttons">
          <a href="/users" className="home-btn">View Users</a>
          <a href="/add" className="home-btn">Add User</a>
        </div>
      </div>
    </>
  );
};

export default Homepage;
