import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, BookOpen, ArrowLeft } from "lucide-react";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {!isHome && (
              <button
                onClick={() => navigate(-1)}
                className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft size={20} className="text-gray-600" />
              </button>
            )}
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <BookOpen size={18} className="text-white" />
              </div>
              <div className="text-left">
                <h1 className="text-base font-bold text-gray-800 leading-tight">
                  MathExplorer
                </h1>
                <p className="text-[10px] text-gray-400 leading-tight">
                  Primary 2 Mathematics
                </p>
              </div>
            </button>
          </div>

          <button
            onClick={() => navigate("/")}
            className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
            title="Go to Dashboard"
          >
            <Home size={20} className="text-gray-500" />
          </button>
        </div>
      </header>

      {/* Main content */}
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 py-6"
      >
        <Outlet />
      </motion.main>
    </div>
  );
}
