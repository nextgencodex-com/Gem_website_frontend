import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate, Outlet, Link } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import { ToastProvider } from "./components/Custom Alert/LuxuryToast";

// Lazy-loaded Public Pages
const Home = lazy(() => import("./components/Home/home"));
const AboutUs = lazy(() => import("./components/About/aboutus"));
const Gifts = lazy(() => import("./components/Gifts/gifts"));
const Popular = lazy(() => import("./components/Popular/popular"));
const PopularItems = lazy(() => import("./components/Popular/popularItems"));
const Category = lazy(() => import("./components/Category/category"));
const CategoryItems = lazy(() => import("./components/Category/categoryItems"));
const GiftsDetails = lazy(
  () => import("./components/GiftsDetails/GiftsDetails"),
);
const ShoppingCart = lazy(() => import("./components/ShoppingCart"));
const ContactUs = lazy(() => import("./components/ContactUs/ContactUs"));
const CustomJewelleryPage = lazy(() => import("./components/custom-jewellery"));

// Lazy-loaded Admin Pages
const AdminPanel = lazy(() => import("./components/Admin/page"));
const AddJewelryType = lazy(
  () => import("./components/Admin/add_jewelry_type"),
);
const AddJewelrySpecs = lazy(() => import("./components/Admin/add_specs"));
const LoginPage = lazy(() => import("./components/Login/LoginPage"));

// Luxury Animated Gemstone Burst Loader
const PageLoader = () => {
  const burstGems = [
    {
      tx: "-72px",
      ty: "-64px",
      rot: "-45deg",
      size: "w-4 h-4",
      delay: "0s",
      color: "text-[#e5c789]",
    },
    {
      tx: "76px",
      ty: "-58px",
      rot: "55deg",
      size: "w-3.5 h-3.5",
      delay: "0.08s",
      color: "text-[#f7f3eb]",
    },
    {
      tx: "-82px",
      ty: "12px",
      rot: "-75deg",
      size: "w-3 h-3",
      delay: "0.14s",
      color: "text-[#f7f3eb]/90",
    },
    {
      tx: "84px",
      ty: "18px",
      rot: "70deg",
      size: "w-4 h-4",
      delay: "0.05s",
      color: "text-[#e5c789]",
    },
    {
      tx: "-58px",
      ty: "70px",
      rot: "-110deg",
      size: "w-3.5 h-3.5",
      delay: "0.18s",
      color: "text-[#e5c789]",
    },
    {
      tx: "62px",
      ty: "68px",
      rot: "120deg",
      size: "w-3 h-3",
      delay: "0.12s",
      color: "text-[#f7f3eb]",
    },
    {
      tx: "0px",
      ty: "-88px",
      rot: "25deg",
      size: "w-3.5 h-3.5",
      delay: "0.22s",
      color: "text-[#e5c789]",
    },
    {
      tx: "-28px",
      ty: "-74px",
      rot: "-20deg",
      size: "w-2.5 h-2.5",
      delay: "0.55s",
      color: "text-[#f7f3eb]/85",
    },
    {
      tx: "36px",
      ty: "-72px",
      rot: "35deg",
      size: "w-3 h-3",
      delay: "0.62s",
      color: "text-[#e5c789]",
    },
    {
      tx: "-68px",
      ty: "-22px",
      rot: "-50deg",
      size: "w-2.5 h-2.5",
      delay: "0.68s",
      color: "text-[#e5c789]/90",
    },
    {
      tx: "66px",
      ty: "-18px",
      rot: "60deg",
      size: "w-2.5 h-2.5",
      delay: "0.58s",
      color: "text-[#f7f3eb]",
    },
    {
      tx: "12px",
      ty: "82px",
      rot: "160deg",
      size: "w-3.5 h-3.5",
      delay: "0.72s",
      color: "text-[#e5c789]",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-[#f7f3eb] flex flex-col items-center justify-center relative overflow-hidden">
      <style>{`
        @keyframes gemScatter {
          0% {
            opacity: 0;
            transform: translate(0px, 0px) scale(0.2) rotate(0deg);
          }
          20% {
            opacity: 1;
            transform: translate(calc(var(--tx) * 0.4), calc(var(--ty) * 0.4)) scale(1.15) rotate(calc(var(--rot) * 0.45));
          }
          75% {
            opacity: 0.9;
            transform: translate(var(--tx), var(--ty)) scale(0.9) rotate(var(--rot));
          }
          100% {
            opacity: 0;
            transform: translate(calc(var(--tx) * 1.25), calc(var(--ty) * 1.25)) scale(0.15) rotate(calc(var(--rot) * 1.2));
          }
        }
        @keyframes gemCoreBeat {
          0%, 100% {
            transform: scale(0.96);
            filter: drop-shadow(0 0 10px rgba(229, 199, 137, 0.35));
          }
          30% {
            transform: scale(1.14);
            filter: drop-shadow(0 0 26px rgba(229, 199, 137, 0.75));
          }
        }
        @keyframes shimmerBar {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(260%); }
        }
      `}</style>

      {/* Subtle background dot pattern */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Ambient center gold aura */}
      <div className="absolute w-72 h-72 rounded-full bg-[#e5c789]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Gem Scatter Stage */}
        <div className="relative w-44 h-44 flex items-center justify-center">
          {/* Outer subtle ring */}
          <div className="absolute inset-6 rounded-full border border-dashed border-[#e5c789]/25 animate-[spin_10s_linear_infinite]" />

          {/* Scattering Cluster of Gems */}
          {burstGems.map((g, idx) => (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              fill="currentColor"
              className={`absolute ${g.size} ${g.color} pointer-events-none`}
              style={{
                "--tx": g.tx,
                "--ty": g.ty,
                "--rot": g.rot,
                opacity: 0,
                animation: `gemScatter 1.7s cubic-bezier(0.22, 1, 0.36, 1) ${g.delay} infinite`,
              }}
            >
              <path d="M12 2L19 9L12 22L5 9L12 2Z" />
            </svg>
          ))}

          {/* Central Faceted Gemstone */}
          <div
            className="relative z-10 text-[#e5c789]"
            style={{ animation: "gemCoreBeat 1.7s ease-in-out infinite" }}
          >
            <svg
              className="w-12 h-12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M6 3h12l4 6-10 13L2 9l4-6z"
                fill="rgba(229, 199, 137, 0.15)"
              />
              <path d="M2 9h20" />
              <path d="M12 22L8 9l4-6 4 6-4 13z" />
            </svg>
          </div>
        </div>

        {/* Brand Label */}
        <p className="mt-2 font-serif text-sm tracking-[0.4em] uppercase text-[#e5c789] font-semibold">
          Luxiris Gems
        </p>

        {/* Sleek Gold Shimmer Progress Line */}
        <div className="w-36 h-[2px] bg-[#e5c789]/15 rounded-full overflow-hidden mt-3">
          <div
            className="w-16 h-full bg-gradient-to-r from-transparent via-[#e5c789] to-transparent"
            style={{ animation: "shimmerBar 1.5s ease-in-out infinite" }}
          />
        </div>

        <p className="mt-3 text-[11px] tracking-[0.2em] uppercase text-[#8a857d] animate-pulse">
          Curating Brilliance...
        </p>
      </div>
    </div>
  );
};

// Admin Route Guard with Luxury Access Denied Screen
const RequireAdmin = () => {
  const isAuthenticated =
    typeof window !== "undefined" &&
    Boolean(localStorage.getItem("admin-auth"));

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-[#f7f3eb] flex items-center justify-center p-4 relative overflow-hidden">
        {/* Subtle Gold Dot Pattern */}
        <div
          className="fixed inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Ambient Warning + Gold Aura */}
        <div className="absolute w-96 h-96 rounded-full bg-red-500/10 blur-3xl -translate-y-12 pointer-events-none" />
        <div className="absolute w-72 h-72 rounded-full bg-[#e5c789]/10 blur-3xl translate-y-12 pointer-events-none" />

        <div className="relative z-10 max-w-md w-full bg-[#0b0b0d]/95 backdrop-blur-md border border-[#e5c789]/25 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
          {/* Top Luxury Gold Accent Line */}
          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-[#e5c789]/80 to-transparent" />

          <div className="p-8 sm:p-10 text-center">
            {/* Warning Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] tracking-[0.25em] uppercase font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
              <span>403 • Restricted Access</span>
            </div>

            {/* Luxury Animated Security Emblem */}
            <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-red-400/30 animate-[spin_14s_linear_infinite]" />
              <div className="absolute inset-2 rounded-full bg-red-500/10 border border-[#e5c789]/30 shadow-[0_0_25px_rgba(248,113,113,0.2)] flex items-center justify-center">
                <svg
                  className="w-9 h-9 text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.6}
                    d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z"
                  />
                </svg>
              </div>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#f7f3eb] mb-3">
              Access <span className="text-[#e5c789]">Denied</span>
            </h2>

            {/* Luxury Diamond Divider */}
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#e5c789]/60" />
              <span className="text-[#e5c789] text-xs">✦</span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#e5c789]/60" />
            </div>

            {/* Message */}
            <p className="text-[#c9c4ba] text-sm leading-relaxed mb-6">
              You do not have authorization to enter the{" "}
              <span className="text-[#f7f3eb] font-medium">
                Luxiris Admin Vault
              </span>
              .
            </p>

            {/* Security Notice Box */}
            <div className="p-3.5 rounded-xl bg-[#141311] border border-[#e5c789]/15 text-[11px] text-[#8a857d] leading-relaxed mb-7">
              Please verify your administrator credentials to unlock management
              controls.
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/admin/login"
                className="flex-1 py-3 px-5 rounded-full bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.3)] flex items-center justify-center gap-2"
              >
                <span>Admin Login</span>
              </Link>
              <Link
                to="/"
                className="flex-1 py-3 px-5 rounded-full bg-[#141311] border border-[#e5c789]/25 hover:border-[#e5c789] text-[#c9c4ba] hover:text-[#e5c789] font-semibold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>← Home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <Outlet />;
};

export default function App() {
  return (
    <ToastProvider>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public routes with Layout (Header & Footer) */}
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route
            path="/about"
            element={
              <Layout>
                <AboutUs />
              </Layout>
            }
          />
          <Route
            path="/gifts"
            element={
              <Layout>
                <Gifts />
              </Layout>
            }
          />
          <Route
            path="/popular"
            element={
              <Layout>
                <Popular />
              </Layout>
            }
          />
          <Route
            path="/popularItems"
            element={
              <Layout>
                <PopularItems />
              </Layout>
            }
          />
          <Route
            path="/category"
            element={
              <Layout>
                <Category />
              </Layout>
            }
          />
          <Route
            path="/categoryItems"
            element={
              <Layout>
                <CategoryItems />
              </Layout>
            }
          />
          <Route
            path="/GiftDetails"
            element={
              <Layout>
                <GiftsDetails />
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <ContactUs />
              </Layout>
            }
          />
          <Route
            path="/custom-jewellery"
            element={
              <Layout>
                <CustomJewelleryPage />
              </Layout>
            }
          />
          <Route
            path="/shopping-cart"
            element={
              <Layout>
                <ShoppingCart />
              </Layout>
            }
          />

          {/* Admin Login (Public) */}
          <Route path="/admin/login" element={<LoginPage />} />

          {/* Protected Admin Routes */}
          <Route element={<RequireAdmin />}>
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/admin/jtype" element={<AddJewelryType />} />
            <Route path="/admin/jspecs" element={<AddJewelrySpecs />} />
          </Route>

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ToastProvider>
  );
}
