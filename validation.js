// export const validateUserData = (userData) => {
//     let errors = [];

//     // Check for missing fields
//     if (!userData.fname) errors.push("First name is required");
//     if (!userData.lname) errors.push("Last name is required");
//     if (!userData.email) errors.push("Email is required");
//     if (!userData.password) errors.push("Password is required");

//     // Validate names (only letters allowed)
//     if (userData.fname && !nameRegex.test(userData.fname)) errors.push("First name must contain only letters");
//     if (userData.lname && !nameRegex.test(userData.lname)) errors.push("Last name must contain only letters");

//     // Validate email
//     if (userData.email && !emailRegex.test(userData.email)) errors.push("Email is invalid");

//     // Validate password (length, special chars, etc.)
//     if (userData.password && !passwordRegex.test(userData.password)) errors.push("Password must be at least 6 characters with letters, numbers & special characters");

//     // Validate role
//     if (userData.role && !['Admin', 'User', 'Public'].includes(userData.role)) {
//         errors.push("Role must be one of 'Admin', 'User', or 'Public'");
//     }

//     return errors;
// };
export const validateUserData = (userData) => {
    let errors = [];
  
    // Regex patterns
    const nameRegex = /^[A-Za-z]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
  
    // Required checks
    if (!userData.fname) errors.push("First name is required");
    if (!userData.lname) errors.push("Last name is required");
    if (!userData.email) errors.push("Email is required");
    if (!userData.password) errors.push("Password is required");
  
    // Name validation
    if (userData.fname && !nameRegex.test(userData.fname)) errors.push("First name must contain only letters");
    if (userData.lname && !nameRegex.test(userData.lname)) errors.push("Last name must contain only letters");
  
    // Email validation
    if (userData.email && !emailRegex.test(userData.email)) errors.push("Email is invalid");
  
    // Password validation
    if (userData.password && !passwordRegex.test(userData.password)) errors.push("Password must be at least 6 characters with letters, numbers & special characters");
  
    // Role validation
    if (userData.role && !['Admin', 'User', 'Public'].includes(userData.role)) {
      errors.push("Role must be one of 'Admin', 'User', or 'Public'");
    }
  
    return errors;
  };
  