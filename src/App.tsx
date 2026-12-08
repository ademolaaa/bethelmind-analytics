import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { ContentProvider } from "@/context/ContentContext.tsx";
import Layout from "@/components/Layout";
import MetaPixelPageView from "@/components/MetaPixelPageView";
import FunnelTracker from "@/components/FunnelTracker";
import TrackingBootstrap from "@/components/TrackingBootstrap";
import SmoothScroll from "@/components/SmoothScroll";

const Home = lazy(() => import("@/pages/Home"));
const SolutionsIndex = lazy(() => import("@/pages/SolutionsIndex"));
const Pricing = lazy(() => import("@/pages/Pricing"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const Signup = lazy(() => import("@/pages/Signup"));
const ServicePage = lazy(() => import("@/pages/ServicePage"));
const BookingPage = lazy(() => import("@/pages/BookingPage"));
const LeadMagnetPage = lazy(() => import("@/pages/LeadMagnetPage"));
const ThankYouPage = lazy(() => import("@/pages/ThankYouPage"));
const WhatsAppLanding = lazy(() => import("@/pages/WhatsAppLanding"));
const FunnelAnalytics = lazy(() => import("@/pages/FunnelAnalytics"));
const Admin = lazy(() => import("@/pages/Admin"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const BlogIndex = lazy(() => import("@/pages/BlogIndex"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const CampaignLanding = lazy(() => import("@/pages/CampaignLanding"));
const LagosShortletControlKit = lazy(() => import("@/pages/LagosShortletControlKit"));
const AffiliatesPage = lazy(() => import("@/pages/AffiliatesPage"));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#030712]">
    <div className="animate-spin rounded-full h-9 w-9 border-t-2 border-b-2 border-[#F59E0B]" />
  </div>
);

export default function App() {
  return (
    <ContentProvider>
      <Router>
        <SmoothScroll>
          <TrackingBootstrap />
          <MetaPixelPageView />
          <FunnelTracker />
          <Routes>
            <Route
              path="/affiliates"
              element={
                <Suspense fallback={<PageLoader />}>
                  <AffiliatesPage />
                </Suspense>
              }
            />
            <Route
              path="/affiliate"
              element={
                <Suspense fallback={<PageLoader />}>
                  <AffiliatesPage />
                </Suspense>
              }
            />
            <Route
              path="/admin"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Admin />
                </Suspense>
              }
            />
            <Route
              path="/lp/:slug"
              element={
                <Suspense fallback={<PageLoader />}>
                  <CampaignLanding />
                </Suspense>
              }
            />
            <Route
              path="*"
              element={
                <Layout>
                  <Routes>
                    <Route
                      path="/"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <Home />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/pricing"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <Pricing />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/solutions"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <SolutionsIndex />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/about"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <About />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/contact"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <Contact />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/signup"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <Signup />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/solutions/:slug"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <ServicePage />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/booking"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <BookingPage />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/free-audit"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <LeadMagnetPage />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/thank-you"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <ThankYouPage />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/whatsapp"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <WhatsAppLanding />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/blog"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <BlogIndex />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/blog/:slug"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <BlogPost />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/funnel-analytics"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <FunnelAnalytics />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/dashboard"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <Dashboard />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/products/lagos-shortlet-control-kit"
                      element={
                        <Suspense fallback={<PageLoader />}>
                          <LagosShortletControlKit />
                        </Suspense>
                      }
                    />
                  </Routes>
                </Layout>
              }
            />
          </Routes>
        </SmoothScroll>
      </Router>
    </ContentProvider>
  );
}
