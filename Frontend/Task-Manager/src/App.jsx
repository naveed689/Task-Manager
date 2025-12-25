import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

// public pages
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

// Admin pages
import AdminDashBoard from "./pages/Admin/AdminDashBoard";
import ManageTasks from "./pages/Admin/ManageTasks";
import CreateTask from "./pages/Admin/CreateTask";
import ManageUsers from "./pages/Admin/ManageUsers";
import Profile from "./pages/Admin/Profile";

// Member pages
import UserDashboard from "./pages/User/UserDashBoard";
import MyTasks from "./pages/User/MyTasks";
import ViewTaskDetails from "./pages/User/ViewTaskDetails";
import UserProfile from "./pages/User/UserProfile";

// route protection
import PrivateRoute from "./routes/PrivateRoute";
import UserProvider, { UserContext } from "./context/userContext";
import { Toaster } from "react-hot-toast";
import Unauthorized from "./pages/Auth/UnAuthorized";

const pageAnimation = {
  initial: {
    opacity: 0,
    y: 50, // next page comes up from below
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
  exit: {
    opacity: 0,
    y: 100, // current page goes down
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

const AnimatedPage = ({ children }) => (
  <motion.div
    variants={pageAnimation}
    initial="initial"
    animate="animate"
    exit="exit"
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return ( 
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
  {/* Public routes */}
  <Route path="/login" element={<AnimatedPage><Login /></AnimatedPage>} />
  <Route path="/signup" element={<AnimatedPage><SignUp /></AnimatedPage>} />
  <Route path="/forgot-password" element={<AnimatedPage><ForgotPassword /></AnimatedPage>} />
  <Route path="/reset-password" element={<AnimatedPage><ResetPassword /></AnimatedPage>} />

        {/* Admin routes */}
        <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
          <Route path="/admin/dashboard" element={<AnimatedPage><AdminDashBoard /></AnimatedPage>} />
          <Route path="/admin/tasks" element={<AnimatedPage><ManageTasks /></AnimatedPage>} />
          <Route path="/admin/create-task" element={<AnimatedPage><CreateTask /></AnimatedPage>} />
          <Route path="/admin/users" element={<AnimatedPage><ManageUsers /></AnimatedPage>} />
          <Route path="/admin/profile" element={<AnimatedPage><Profile/></AnimatedPage>}/>
        </Route>

        {/* User routes */}
        <Route element={<PrivateRoute allowedRoles={["member"]} />}>
          <Route path="/user/dashboard" element={<AnimatedPage><UserDashboard /></AnimatedPage>} />
          <Route path="/user/tasks" element={<AnimatedPage><MyTasks /></AnimatedPage>} />
          <Route path="/user/task-details/:id" element={<AnimatedPage><ViewTaskDetails /></AnimatedPage>} />
          <Route path="/user/profile" element={<AnimatedPage><UserProfile /></AnimatedPage>} />
        </Route>

        {/* Fallback routes */}
        <Route path="/unauthorized" element={<AnimatedPage><Unauthorized /></AnimatedPage>} />
        <Route path="/" element={<AnimatedPage><RootRedirect /></AnimatedPage>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <UserProvider>
        <AnimatedRoutes />
        <Toaster
          toastOptions={{
            className: "",
            style: {
              fontSize: "13px",
            },
          }}
        />
      </UserProvider>
    </Router>
  );
}
export default App;

// Smart redirect component
const RootRedirect = () => {
  const { user, loading } = useContext(UserContext);

  if (loading) return null;

  if (!user) return <Navigate to="/login" />;

  return user.role === "admin" ? (
    <Navigate to="/admin/dashboard" />
  ) : (
    <Navigate to="/user/dashboard" />
  );
};
