import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { RequireRole } from "../components/layout/RequireRole";
import Login from "../pages/Login";
import DirectorDashboard from "../pages/director/Dashboard";
import Rooms from "../pages/director/Rooms";
import RoomDetail from "../pages/director/RoomDetail";
import Reports from "../pages/director/Reports";
import Finance from "../pages/director/Finance";
import Admin from "../pages/director/Admin";
import TeacherDashboard from "../pages/teacher/Dashboard";
import TeacherStudents from "../pages/teacher/Students";
import Attendance from "../pages/shared/Attendance";
import Profile from "../pages/Profile";
import StudentProfile from "../pages/shared/StudentProfile";

export const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      {
        path: "director/dashboard",
        element: <RequireRole roles={["diretor", "ti"]}><DirectorDashboard /></RequireRole>,
      },
      {
        path: "director/rooms",
        element: <RequireRole roles={["diretor", "ti"]}><Rooms /></RequireRole>,
      },
      {
        path: "director/rooms/:id",
        element: <RequireRole roles={["diretor", "ti"]}><RoomDetail /></RequireRole>,
      },
      {
        path: "director/reports",
        element: <RequireRole roles={["diretor", "ti"]}><Reports /></RequireRole>,
      },
      {
        path: "director/finance",
        element: <RequireRole roles={["diretor", "ti"]}><Finance /></RequireRole>,
      },
      {
        path: "director/admin",
        element: <RequireRole roles={["diretor", "ti"]}><Admin /></RequireRole>,
      },
      {
        path: "teacher/dashboard",
        element: <RequireRole roles={["professor", "substituto"]}><TeacherDashboard /></RequireRole>,
      },
      {
        path: "teacher/students",
        element: <RequireRole roles={["ti", "professor"]}><TeacherStudents /></RequireRole>,
      },
      {
        path: "students/:studentId",
        element: <RequireRole roles={["ti", "diretor", "professor", "substituto"]}><StudentProfile /></RequireRole>,
      },
      {
        path: "profile",
        element: <RequireRole roles={["ti", "diretor", "professor", "substituto"]}><Profile /></RequireRole>,
      },
      {
        path: "attendance",
        element: <RequireRole roles={["ti", "diretor", "professor", "substituto"]}><Attendance /></RequireRole>,
      },
      {
        path: "attendance/:roomId",
        element: <RequireRole roles={["ti", "diretor", "professor", "substituto"]}><Attendance /></RequireRole>,
      },
    ],
  },
]);
