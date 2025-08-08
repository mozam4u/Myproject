// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import './Navbar.css';

// const Navbar = () => {
//    const [menuOpen, setMenuOpen] = useState(false);
  
//     return (
//       <>
//         {/* Wix-like Navbar */}
//         <nav className="wix-navbar">
//           <div className="nav-container">
//             <div className="nav-logo">My Data Forum</div>
//             <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
//               <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
//               <Link to="/users" onClick={() => setMenuOpen(false)}>View Users</Link>
//               <Link to="/add" onClick={() => setMenuOpen(false)}>Add User</Link>
//               <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
  
  
//               <div className="signin-dropdown"
//              onMouseEnter={() => setMenuOpen(true)}
//              onMouseLeave={() => setMenuOpen(false)}>
//           <span className="signin-link">SignIn ▾</span>
//           {menuOpen && (
//             <div className="signin-panel">
//               <Link to="/signin/admin" onClick={() => setMenuOpen(false)}>Admin</Link>
//               <Link to="/signin/private" onClick={() => setMenuOpen(false)}>Private</Link>
//               <Link to="/signin/public" onClick={() => setMenuOpen(false)}>Public</Link>
//             </div>
//           )}
//         </div>
  
      
  
//             </div>
//             <div className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
//               ☰
//             </div>
//           </div>
//         </nav>
  
        
//       </>
//     );
//   };
  
//   export default Navbar;
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation(); // Get the current route

  // Function to check if the link matches the current path
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <>
      <nav className="wix-navbar">
        <div className="nav-container">
          <div className="nav-logo">My Data Forum</div>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <Link to="/" className={isActive('/')}>
              Home
            </Link>
            <Link to="/users" className={isActive('/users')}>
              View Users
            </Link>
            <Link to="/add" className={isActive('/add')}>
              Add User
            </Link>
            <Link to="/about" className={isActive('/about')}>
              About
            </Link>

            <div
              className="signin-dropdown"
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
            >
              <span className="signin-link">SignIn ▾</span>
              {menuOpen && (
                <div className="signin-panel">
                  <Link to="/signin/admin" onClick={() => setMenuOpen(false)}>
                    Admin
                  </Link>
                  <Link to="/signin/private" onClick={() => setMenuOpen(false)}>
                    Private
                  </Link>
                  <Link to="/signin/public" onClick={() => setMenuOpen(false)}>
                    Public
                  </Link>
                </div>
              )}
            </div>
          </div>
          <div className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
