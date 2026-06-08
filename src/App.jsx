import React from "react";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import AddEmployee from "./Pages/Addemploye";
import Employeview from "./Pages/Employeview";
import {BrowserRouter,Routes,Route} from "react-router-dom"
import { AuthProvider } from "./AuthContext";
import NavbarComp from "./Components/NavbarComponent";
import { ToastContainer } from "react-toastify";
import ProtectedRoutes from "./Components/Protectedroutes";
import UpdateEmployee from "./Pages/UpdateEmployee";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavbarComp/>
        <ToastContainer />
        <Routes>
          <Route path="/" element ={<ProtectedRoutes ><AddEmployee></AddEmployee></ProtectedRoutes>}/>
          <Route path="/addEmp" element={<ProtectedRoutes><Employeview></Employeview></ProtectedRoutes>}/>
          <Route path="/updateEmp/:empid" element={<ProtectedRoutes><UpdateEmployee></UpdateEmployee></ProtectedRoutes>}/>
          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
