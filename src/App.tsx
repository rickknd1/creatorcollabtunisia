import { Routes, Route, Navigate } from "react-router-dom";
import SplashPage from "./pages/Splash";
import OnboardingPage from "./pages/Onboarding";
import LoginPage from "./pages/Login";
import SignupPage from "./pages/Signup";
import HomePage from "./pages/Home";
import DiscoverPage from "./pages/Discover";
import MatchPage from "./pages/Match";
import CreatorProfilePage from "./pages/CreatorProfile";
import MyProfilePage from "./pages/MyProfile";
import OpportunitiesPage from "./pages/Opportunities";
import OpportunityDetailPage from "./pages/OpportunityDetail";
import CreateCollabPage from "./pages/CreateCollab";
import ContractPage from "./pages/Contract";
import ProjectBoardPage from "./pages/ProjectBoard";
import MessagesPage from "./pages/Messages";
import ChatPage from "./pages/Chat";
import WalletPage from "./pages/Wallet";
import PaymentPage from "./pages/Payment";
import GrantsPage from "./pages/Grants";
import GrantDetailPage from "./pages/GrantDetail";
import BrandDashboardPage from "./pages/BrandDashboard";
import TalentSpotlightPage from "./pages/TalentSpotlight";
import AcademyPage from "./pages/Academy";
import CourseDetailPage from "./pages/CourseDetail";
import MarketplacePage from "./pages/Marketplace";
import EventsPage from "./pages/Events";
import PremiumPage from "./pages/Premium";
import NotificationsPage from "./pages/Notifications";
import SettingsPage from "./pages/Settings";
import CertificationPage from "./pages/Certification";
import ImpactPage from "./pages/Impact";
import PitchPage from "./pages/Pitch";
import CreateMenuPage from "./pages/CreateMenu";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      <Route path="/home" element={<HomePage />} />
      <Route path="/discover" element={<DiscoverPage />} />
      <Route path="/match/:id" element={<MatchPage />} />
      <Route path="/creator/:id" element={<CreatorProfilePage />} />
      <Route path="/profile" element={<MyProfilePage />} />

      <Route path="/opportunities" element={<OpportunitiesPage />} />
      <Route path="/opportunities/:id" element={<OpportunityDetailPage />} />

      <Route path="/create" element={<CreateMenuPage />} />
      <Route path="/create/collab" element={<CreateCollabPage />} />
      <Route path="/contract/:id" element={<ContractPage />} />
      <Route path="/project/:id" element={<ProjectBoardPage />} />

      <Route path="/messages" element={<MessagesPage />} />
      <Route path="/chat/:id" element={<ChatPage />} />

      <Route path="/wallet" element={<WalletPage />} />
      <Route path="/payment/:id" element={<PaymentPage />} />

      <Route path="/grants" element={<GrantsPage />} />
      <Route path="/grants/:id" element={<GrantDetailPage />} />

      <Route path="/brand" element={<BrandDashboardPage />} />
      <Route path="/brand/spotlight" element={<TalentSpotlightPage />} />
      <Route path="/brand/impact" element={<ImpactPage />} />

      <Route path="/academy" element={<AcademyPage />} />
      <Route path="/academy/:id" element={<CourseDetailPage />} />

      <Route path="/marketplace" element={<MarketplacePage />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/premium" element={<PremiumPage />} />
      <Route path="/notifications" element={<NotificationsPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/certification" element={<CertificationPage />} />

      <Route path="/pitch" element={<PitchPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
