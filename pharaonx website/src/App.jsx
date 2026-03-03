import { Routes, Route } from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import Layout from "./components/Layout";
import Home from "./pages/Home/index.jsx";
import ContactUs from "./pages/ContactUs/index.jsx";
import Partnership from "./pages/Partnership";
import AboutUs from "./pages/AboutUs";
import Solutions from "./pages/Solutions";
import ProfessionalServices from "./pages/ProfessionalServices";
import Collaboration from "./pages/Collaboration";
import DataCenter from "./pages/DataCenter";
import CyberSecurity from "./pages/CyberSecurity";

// Ecosystem Pages
import CloudMigration from "./pages/CloudMigration";
import BusinessApplicationDevelopment from "./pages/BusinessApplicationDevelopment";
import AIEnabledDevSecOps from "./pages/AIEnabledDevSecOps";
import AIAgentSolutions from "./pages/AIAgentSolutions";
import BusinessProcessAutomation from "./pages/BusinessProcessAutomation";
import CallCenterAsAService from "./pages/CallCenterAsAService";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/partnership" element={<Partnership />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route
          path="/solutions/professional-services"
          element={<ProfessionalServices />}
        />
        <Route path="/solutions/collaboration" element={<Collaboration />} />
        <Route path="/solutions/data-center" element={<DataCenter />} />
        <Route path="/solutions/cyber-security" element={<CyberSecurity />} />

        {/* Ecosystem Routes */}
        <Route path="/ecosystem/cloud-migration" element={<CloudMigration />} />
        <Route
          path="/ecosystem/business-application-development"
          element={<BusinessApplicationDevelopment />}
        />
        <Route
          path="/ecosystem/ai-enabled-devsecops"
          element={<AIEnabledDevSecOps />}
        />
        <Route
          path="/ecosystem/ai-agent-solutions"
          element={<AIAgentSolutions />}
        />
        <Route
          path="/ecosystem/business-process-automation"
          element={<BusinessProcessAutomation />}
        />
        <Route path="/ecosystem/ccaas" element={<CallCenterAsAService />} />

        {/* Future routes will be added here inside the layout */}
      </Route>
    </Routes>
  );
}

export default App;
