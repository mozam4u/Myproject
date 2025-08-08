// // import React from 'react';
// // import { Link } from "react-router-dom";
// // import "../adduser/add.css";


// // const Edit = () => {
// //   return (

// // <div className="addUser">
// //       <Link to={"/"}>Back</Link>
// //       <h3> Edit user</h3>
// //       <form>
// //         <div className="inputGroup">
// //           <label htmlFor="name">Name</label>
// //           <input
// //             type="text"
// //             id="name"
// //             name="name"
// //             autoComplete="off"
// //             placeholder="Name"
// //           />
// //         </div>
    
// //         <div className="inputGroup">
// //           <label htmlFor="address">Address</label>
// //           <input
// //             type="text"
// //             id="address"
// //             name="address"
// //             autoComplete="off"
// //             placeholder="Address"
// //           />
// //         </div>
// //         <div className="inputGroup">
// //           <label htmlFor="pincode">Pincode</label>
// //           <input
// //             type="text"
// //             id="pincode"
// //             name="pincode"
// //             autoComplete="off"
// //             placeholder="Pincode"
// //           />
// //         </div>
// //         <div className="inputGroup">
// //           <button type="submit">Update user</button>
// //         </div>
// //       </form>
// //     </div>  )
// // }
// // export default Edit;

// // import React, { useEffect, useState } from 'react'
// // import { Link, useNavigate, useParams } from 'react-router-dom';
// // import axios from "axios";
// // import "../adduser/add.css";
// // import toast from 'react-hot-toast';

// // const Edit = () => {

// //  const users = {
// //     name: "",
// //     address: "",
// //     pincode: ""
// //  }

// //  const {id} = useParams();
// //  const navigate = useNavigate();
// //  const [user, setUser] = useState(users);

// //  const inputChangeHandler = (e) =>{
// //     const {name, value} = e.target;
// //     setUser({...user, [name]:value});
// //     console.log(user);
// //  }

// //  useEffect(()=>{
// //     axios.get(`http://localhost:8000/api/getone/${id}`)
// //     .then((response)=>{
// //         setUser(response.data)
// //     })
// //     .catch((error)=>{
// //         console.log(error);
// //     })
// //  },[id])


// //  const submitForm = async(e)=>{
// //     e.preventDefault();
// //     await axios.put(`http://localhost:8000/api/update/${id}`, user)
// //     .then((response)=>{
// //        toast.success(response.data.msg, {position:"top-right"})
// //        navigate("/")
// //     })
// //     .catch(error => console.log(error))
// //  }

// //   return (
// //     <div className='addUser'>
// //         <Link to={"/"}>Back</Link>
// //         <h3>Update user</h3>
// //         <form className='addUserForm' onSubmit={submitForm}>
// //             <div className="inputGroup">
// //                 <label htmlFor="fname">First Name </label>
// //                 <input type="text" value={user.fname} onChange={inputChangeHandler} id="fname" name="fname" autoComplete='off' placeholder='First name' />
// //             </div>
// //             <div className="inputGroup">
// //                 <label htmlFor="lname">Last Name</label>
// //                 <input type="text" value={user.lname} onChange={inputChangeHandler} id="lname" name="lname" autoComplete='off' placeholder='Last name' />
// //             </div>
// //             <div className="inputGroup">
// //                 <label htmlFor="email">Email</label>
// //                 <input type="email" value={user.email} onChange={inputChangeHandler} id="email" name="email" autoComplete='off' placeholder='Email' />
// //             </div>
// //             <div className="inputGroup">
// //                 <button type="submit">UPDATE USER</button>
// //             </div>
// //         </form>
// //     </div>
// //   )
// // }

// // export default Edit

// import React, { useEffect, useState } from 'react'
// import { Link, useNavigate, useParams } from 'react-router-dom';
// import axios from "axios";
// import "../adduser/add.css";
// import toast from 'react-hot-toast';

// const Edit = () => {

//  const users = {
//     fname: "",
//     lname: "",
//     email: ""
//  }

//  const {id} = useParams();
//  const navigate = useNavigate();
//  const [user, setUser] = useState(users);

//  const inputChangeHandler = (e) =>{
//     const {name, value} = e.target;
//     setUser({...user, [name]:value});
//     console.log(user);
//  }

//  useEffect(()=>{
//     axios.get(`http://localhost:8000/api/getone/${id}`)
//     .then((response)=>{
//         setUser(response.data)
//     })
//     .catch((error)=>{
//         console.log(error);
//     })
//  },[id])


//  const submitForm = async(e)=>{
//     e.preventDefault();
//     await axios.put(`http://localhost:8000/api/update/${id}`, user)
//     .then((response)=>{
//        toast.success(response.data.msg, {position:"top-right"})
//        navigate("/")
//     })
//     .catch(error => console.log(error))
//  }

//   return (
//     <div className='addUser'>
//         <Link to={"/"}>Back</Link>
//         <h3>Update user</h3>
//         <form className='addUserForm' onSubmit={submitForm}>
//             <div className="inputGroup">
//                 <label htmlFor="fname">First name</label>
//                 <input type="text" value={user.fname} onChange={inputChangeHandler} id="fname" name="fname" autoComplete='off' placeholder='First name' />
//             </div>
//             <div className="inputGroup">
//                 <label htmlFor="lname">Last name</label>
//                 <input type="text" value={user.lname} onChange={inputChangeHandler} id="lname" name="lname" autoComplete='off' placeholder='Last name' />
//             </div>
//             <div className="inputGroup">
//                 <label htmlFor="email">Email</label>
//                 <input type="email" value={user.email} onChange={inputChangeHandler} id="email" name="email" autoComplete='off' placeholder='Email' />
//             </div>
//             <div className="inputGroup">
//                 <button type="submit">UPDATE USER</button>
//             </div>
//         </form>
//     </div>
//   )
// }

// export default Edit


import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from "axios";
import "../adduser/add.css";
import toast from 'react-hot-toast';

const Edit = () => {

 const users = {
    fname: "",
    lname: "",
    email: "",
    password: "",
    role: "Public"
 }

 const {id} = useParams();
 const navigate = useNavigate();
 const [user, setUser] = useState(users);

 const inputChangeHandler = (e) =>{
    const {name, value} = e.target;
    setUser({...user, [name]:value});
    console.log(user);
 }

 useEffect(()=>{
    axios.get(`http://localhost:8000/api/getone/${id}`)
    .then((response)=>{
        setUser(response.data)
    })
    .catch((error)=>{
        console.log(error);
    })
 },[id])


 const submitForm = async(e)=>{
    e.preventDefault();
    await axios.put(`http://localhost:8000/api/update/${id}`, user)
    .then((response)=>{
       toast.success(response.data.msg, {position:"top-right"})
       navigate("/users")
    })
    .catch(error => console.log(error))
 }

  return (
    <div className='addUser'>
        <Link to={"/"}>Back</Link>
        <h3>Update user</h3>
        <form className='addUserForm' onSubmit={submitForm}>
            <div className="inputGroup">
                <label htmlFor="fname">First name</label>
                <input type="text" value={user.fname} onChange={inputChangeHandler} id="fname" name="fname" autoComplete='off' placeholder='First name' />
            </div>
            <div className="inputGroup">
                <label htmlFor="lname">Last name</label>
                <input type="text" value={user.lname} onChange={inputChangeHandler} id="lname" name="lname" autoComplete='off' placeholder='Last name' />
            </div>
            <div className="inputGroup">
                <label htmlFor="email">Email</label>
                <input type="email" value={user.email} onChange={inputChangeHandler} id="email" name="email" autoComplete='off' placeholder='Email' />
            </div>
            <div className="inputGroup">
                <label htmlFor="password">Password</label>
                <input type="password" value={user.password} onChange={inputChangeHandler} id="password" name="password" autoComplete='off' placeholder='password' />
            </div>
          
            <div className="inputGroup">
          <label htmlFor="role">Role</label>
          { <select
  id="role"
  name="role"
  value={user.role}
  onChange={inputChangeHandler}
>
  <option value="">-- Select Role --</option>
  <option value="Admin">Admin</option>   {/* Capital A */}
  <option value="User">User</option>     {/* Capital U */}
  <option value="Public">Public</option> {/* Capital P */}
</select> 
}

</div>
            
            <div className="inputGroup">
                <button type="submit">UPDATE USER</button>
            </div>
        </form>
    </div>
  )
}

export default Edit