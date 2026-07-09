import { Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { AuthPage } from "./pages/AuthPage";
import { BrandPage } from "./pages/BrandPage";
import { ChallengePage } from "./pages/ChallengePage";
import { CooperationPage } from "./pages/CooperationPage";
import { CreatorDetailPage } from "./pages/CreatorDetailPage";
import { CreatorsPage } from "./pages/CreatorsPage";
import { HomePage } from "./pages/HomePage";
import { MembershipPage } from "./pages/MembershipPage";
import { StudioPage } from "./pages/StudioPage";
import { WorkDetailPage } from "./pages/WorkDetailPage";
import { WorksPage } from "./pages/WorksPage";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/works/:id" element={<WorkDetailPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/brand" element={<BrandPage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/creators" element={<CreatorsPage />} />
        <Route path="/creators/:id" element={<CreatorDetailPage />} />
        <Route path="/challenge" element={<ChallengePage />} />
        <Route path="/membership" element={<MembershipPage />} />
        <Route path="/cooperation" element={<CooperationPage />} />
      </Routes>
      <Footer />
    </div>
  );
}
