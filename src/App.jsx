import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./page/Login";
import Register from "./page/Register";
import Dashboard from "./page/Dashboard";
import PatientList from "./page/PatientList";
import AddPatient from "./page/AddPatient";
import EditPatient from "./page/EditPatient";
import PrivateRoute from "./routes/PrivateRoute";
import './App.css'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/patients" element={
          <PrivateRoute>
            <PatientList />
          </PrivateRoute>
        } />
        <Route path="/add-patient" element={
          <PrivateRoute>
            <AddPatient />
          </PrivateRoute>
        } />
        <Route path="/edit-patient/:id" element={
          <PrivateRoute>
            <EditPatient />
          </PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;