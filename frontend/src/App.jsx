import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Application from "./pages/Application";
import AddApplication from "./pages/AddApplication";
import ApplicationDetails from "./pages/ApplicationDetails";
import EditApplication from "./pages/EditApplication";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* Dashboard */}
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Applications */}
        <Route
          path="/applications"
          element={<Application />}
        />

        {/* Add Application */}
        <Route
          path="/add"
          element={<AddApplication />}
        />

        {/* Application Details */}
        <Route
          path="/applications/:id"
          element={<ApplicationDetails />}
        />

        {/* Edit Application */}
        <Route
          path="/applications/edit/:id"
          element={<EditApplication />}
        />

        {/* Unknown URL */}
        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />

      </Routes>
    </>
  );
}

export default App;