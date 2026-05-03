import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import Home from "@/src/pages/Home";
import { AuthProvider } from "@/src/context/AuthContext";
import { ProtectedRoute } from "@/src/components/auth/ProtectedRoute";
import { LoadingScreen } from "@/src/components/ui/LoadingScreen";

import { HelmetProvider } from "react-helmet-async";

// Lazy Loaded Pages
const Services = lazy(() => import("@/src/pages/Services"));
const ServiceDetail = lazy(() => import("@/src/pages/ServiceDetail"));
const Gallery = lazy(() => import("@/src/pages/Gallery"));
const Offers = lazy(() => import("@/src/pages/Offers"));
const Contact = lazy(() => import("@/src/pages/Contact"));
const Admin = lazy(() => import("@/src/pages/Admin"));
const AdminDashboard = lazy(() => import("@/src/pages/AdminDashboard"));

function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="flex flex-col min-h-screen">
      {!isAdminRoute && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <HelmetProvider>
        <AuthProvider>
          <LayoutWrapper>
            <Suspense fallback={<LoadingScreen />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/admin" element={<Admin />} />
                <Route 
                  path="/admin/dashboard" 
                  element={
                    <ProtectedRoute>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </Suspense>
          </LayoutWrapper>
        </AuthProvider>
      </HelmetProvider>
    </Router>
  );
}
