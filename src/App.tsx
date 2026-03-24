import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { GymProvider } from "@/context/GymContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import Members from "@/pages/Members";
import Trainers from "@/pages/Trainers";
import Subscriptions from "@/pages/Subscriptions";
import Classes from "@/pages/Classes";
import Fitness from "@/pages/Fitness";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <AuthProvider>
        <GymProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout><Dashboard /></DashboardLayout></ProtectedRoute>} />
              <Route path="/members" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout><Members /></DashboardLayout></ProtectedRoute>} />
              <Route path="/trainers" element={<ProtectedRoute allowedRoles={["admin"]}><DashboardLayout><Trainers /></DashboardLayout></ProtectedRoute>} />
              <Route path="/subscriptions" element={<ProtectedRoute allowedRoles={["admin", "member"]}><DashboardLayout><Subscriptions /></DashboardLayout></ProtectedRoute>} />
              <Route path="/classes" element={<ProtectedRoute><DashboardLayout><Classes /></DashboardLayout></ProtectedRoute>} />
              <Route path="/fitness" element={<ProtectedRoute><DashboardLayout><Fitness /></DashboardLayout></ProtectedRoute>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </GymProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
