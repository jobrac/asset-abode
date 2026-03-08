import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { WorkspaceLayout, AccountLayout } from "@/components/layout/Layouts";

import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";

import OnboardingAccount from "@/pages/onboarding/OnboardingAccount";
import OnboardingWorkspace from "@/pages/onboarding/OnboardingWorkspace";

import AccountWorkspaces from "@/pages/account/AccountWorkspaces";
import AccountMembers from "@/pages/account/AccountMembers";
import AccountBilling from "@/pages/account/AccountBilling";
import AccountRoles from "@/pages/account/AccountRoles";

import WorkspaceDashboard from "@/pages/workspace/WorkspaceDashboard";
import ProductsList from "@/pages/workspace/ProductsList";
import ProductCreate from "@/pages/workspace/ProductCreate";
import ProductDetail from "@/pages/workspace/ProductDetail";
import CategoriesPage from "@/pages/workspace/CategoriesPage";
import OptionsPage from "@/pages/workspace/OptionsPage";
import AttributesPage from "@/pages/workspace/AttributesPage";
import MediaPage from "@/pages/workspace/MediaPage";
import ChannelsPage from "@/pages/workspace/ChannelsPage";
import WorkspaceMembers from "@/pages/workspace/WorkspaceMembers";
import RolesPage from "@/pages/workspace/RolesPage";
import ApiKeysPage from "@/pages/workspace/ApiKeysPage";
import AuditLogPage from "@/pages/workspace/AuditLogPage";
import WorkspaceSettings from "@/pages/workspace/WorkspaceSettings";
import JobsPage from "@/pages/workspace/JobsPage";
import ProductImport from "@/pages/workspace/ProductImport";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Onboarding */}
            <Route path="/onboarding/account" element={<OnboardingAccount />} />
            <Route path="/onboarding/workspace" element={<OnboardingWorkspace />} />

            {/* Account Dashboard */}
            <Route path="/account" element={<AccountLayout />}>
              <Route index element={<AccountWorkspaces />} />
              <Route path="workspaces" element={<AccountWorkspaces />} />
              <Route path="members" element={<AccountMembers />} />
              <Route path="roles" element={<AccountRoles />} />
              <Route path="billing" element={<AccountBilling />} />
            </Route>

            {/* Workspace Dashboard */}
            <Route path="/w/:slug" element={<WorkspaceLayout />}>
              <Route index element={<WorkspaceDashboard />} />
              <Route path="products" element={<ProductsList />} />
              <Route path="products/new" element={<ProductCreate />} />
              <Route path="products/import" element={<ProductImport />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="categories" element={<CategoriesPage />} />
              <Route path="options" element={<OptionsPage />} />
              <Route path="attributes" element={<AttributesPage />} />
              <Route path="media" element={<MediaPage />} />
              <Route path="jobs" element={<JobsPage />} />
              <Route path="channels" element={<ChannelsPage />} />
              <Route path="settings" element={<WorkspaceSettings />} />
              <Route path="settings/members" element={<WorkspaceMembers />} />
              <Route path="settings/roles" element={<RolesPage />} />
              <Route path="settings/api-keys" element={<ApiKeysPage />} />
              <Route path="settings/audit" element={<AuditLogPage />} />
            </Route>

            {/* Root redirect */}
            <Route path="/" element={<Navigate to="/account" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
