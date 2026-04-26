import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "@/layouts/admin-layout";
import Dashboard from "@/pages/dashboard";
import Settings from "@/pages/settings";

function App() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
