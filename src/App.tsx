import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./AppContext";
import PhoneFrame from "./components/PhoneFrame";
import Splash from "./screens/Splash";
import RoleSelect from "./screens/RoleSelect";
import Home from "./screens/Home";
import Simulation from "./screens/Simulation";
import Chatbot from "./screens/Chatbot";

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <PhoneFrame>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/role" element={<RoleSelect />} />
            <Route path="/home" element={<Home />} />
            <Route path="/simulation/:planetId" element={<Simulation />} />
            <Route path="/simulation" element={<Navigate to="/simulation/earth" replace />} />
            <Route path="/chat" element={<Chatbot />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PhoneFrame>
      </HashRouter>
    </AppProvider>
  );
}
