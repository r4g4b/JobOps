import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProfileProvider } from "./context/ProfileContext";
import { ThemeProvider } from "./context/ThemeContext";
import AppLayout from "./components/layout/AppLayout";
import AuthLayout from "./components/layout/AuthLayout";
import ScrollToTop from "./components/layout/ScrollToTop";
import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import PlaceholderPage, {
  DynamicPlaceholderPage,
} from "./pages/PlaceholderPage";
import NotFoundPage from "./pages/NotFoundPage";
import LegalPage from "./pages/LegalPage";
import {
  BriefcaseIcon,
  LockIcon,
  PlusIcon,
  SparklesIcon,
} from "./components/icons";

export default function App() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <ThemeProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route element={<AuthLayout />}>
                <Route index element={<HomePage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route
                  path="login"
                  element={
                    <PlaceholderPage
                      title="Log in"
                      description="The login flow is part of the next migration slice. Registration, profile, and settings are fully migrated and ready to use."
                      icon={LockIcon}
                      primaryTo="/register"
                      primaryLabel="Create an account"
                      secondaryTo="/"
                      secondaryLabel="Back home"
                    />
                  }
                />
                <Route path="privacy" element={<LegalPage type="privacy" />} />
                <Route path="terms" element={<LegalPage type="terms" />} />
              </Route>

              <Route element={<AppLayout />}>
                <Route
                  path="dashboard"
                  element={
                    <PlaceholderPage
                      title="Dashboard"
                      description="The dashboard is part of the next migration slice. Your profile and settings data are already saved locally and ready to feed the counters."
                      icon={SparklesIcon}
                      primaryTo="/profile"
                      primaryLabel="Open profile"
                      secondaryTo="/settings"
                      secondaryLabel="Open settings"
                    />
                  }
                />
                <Route
                  path="applications"
                  element={
                    <PlaceholderPage
                      title="Applications"
                      description="The applications list, search, filters, and add/edit flows will land in the next slice. The dynamic /applications/:id route is already wired."
                      icon={BriefcaseIcon}
                      primaryTo="/applications/123"
                      primaryLabel="See a dynamic route"
                      secondaryTo="/profile"
                      secondaryLabel="Open profile"
                    />
                  }
                />
                <Route
                  path="applications/new"
                  element={
                    <PlaceholderPage
                      title="Add application"
                      description="The add application form is part of the next migration slice. This route is reserved and ready for it."
                      icon={PlusIcon}
                      primaryTo="/applications"
                      primaryLabel="Back to applications"
                      secondaryTo="/profile"
                      secondaryLabel="Open profile"
                    />
                  }
                />
                <Route
                  path="applications/:id"
                  element={<DynamicPlaceholderPage />}
                />
                <Route
                  path="applications/:id/edit"
                  element={<DynamicPlaceholderPage mode="edit" />}
                />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              <Route
                path="registeration"
                element={<Navigate to="/register" replace />}
              />
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </ProfileProvider>
    </AuthProvider>
  );
}
