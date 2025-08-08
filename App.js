import { BrowserRouter, Routes, Route } from "react-router-dom";
import User from './components/getuser/User';
import Add from './components/adduser/add';
import Edit from  './components/updateuser/Edit';
import Homepage from './components/homepage/homepage';
import Navbar from './components/navbar/Navbar.jsx';  
import Login from './components/login/login.jsx';
import Register from './components/registartion/registration.jsx';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />  {/* ✅ Navbar globally */}
        <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
          <Route path="/" element={<Homepage />} />
          <Route path="/users" element={<User />} />
          <Route path="/add" element={<Add />} />
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="/delete" element={"delete user page"} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
