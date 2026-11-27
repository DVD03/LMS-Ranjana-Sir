import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Student Portal & Pages
import StudentLayout from './pages/student/StudentLayout';
import DashboardPage from './pages/student/DashboardPage';
import StudentCoursesPage from './pages/student/CoursesPage';
import CourseDetailPage from './pages/student/CourseDetailPage';
import MyLearningPage from './pages/student/MyLearningPage';
import StudentClassesPage from './pages/student/ClassesPage';
import ResultsPage from './pages/student/ResultsPage';
import CertificatesPage from './pages/student/CertificatesPage';
import ExamsPage from './pages/student/ExamsPage';
import ExamPapersPage from './pages/student/ExamPapersPage';
import PaymentsPage from './pages/student/PaymentsPage';
import NotificationsPage from './pages/student/NotificationsPage';
import NoticeboardPage from './pages/student/NoticeboardPage';
import StudentChatPage from './pages/student/StudentChatPage';

import ProfilePage from './pages/student/ProfilePage';
import StudentIdCardPage from './pages/student/StudentIdCardPage';
import StudentAuthPage from './pages/client/StudentAuthPage';
import StudentProtectedRoute from './components/StudentProtectedRoute';
import ExamRegistrationPage from './pages/client/ExamRegistrationPage';

// Public Website Pages & Layout
import PublicLayout from './components/client/PublicLayout';
import LandingPage from './pages/client/LandingPage';
import AboutUsPage from './pages/client/AboutUsPage';
import SubjectsPublicPage from './pages/client/SubjectsPublicPage';
import TeachersPublicPage from './pages/client/TeachersPublicPage';
import ResultsPublicPage from './pages/client/ResultsPublicPage';
import NewsPublicPage from './pages/client/NewsPublicPage';
import GalleryPublicPage from './pages/client/GalleryPublicPage';
import ContactPublicPage from './pages/client/ContactPublicPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import LoginPage from './pages/admin/LoginPage';
import SubjectsPage from './pages/admin/SubjectsPage';
import EmployeePage from './pages/admin/EmployeePage';
import StudentsPage from './pages/admin/StudentsPage';
import SalaryPage from './pages/admin/SalaryPage';
import ClassPage from './pages/admin/ClassPage';
import ClassesViewPage from './pages/admin/ClassesViewPage';
import ExpensesPage from './pages/admin/ExpensesPage';
import IncomePage from './pages/admin/IncomePage';
import ExtraIncomePage from './pages/admin/ExtraIncomePage';
import MarksPage from './pages/admin/MarksPage';
import PaymentPage from './pages/admin/PaymentPage';
import ExamPage from './pages/admin/ExamPage';
import StudentActivitiesPage from './pages/admin/StudentActivitiesPage';
import ProtectedRoute from './components/ProtectedRoute';
import { NotificationProvider } from './context/NotificationContext';
import { ThemeProvider } from './context/ThemeContext';
import { SettingsProvider } from './context/SettingsContext';

import './App.css';

const App = () => {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <NotificationProvider>
          <Router>
            <div className="app">
        <Routes>
          {/* Student Authentication Routes */}
          <Route path="/student/login" element={<StudentAuthPage initialMode="signin" />} />
          <Route path="/student/register" element={<StudentAuthPage initialMode="signup" />} />
          <Route path="/login" element={<Navigate to="/student/login" replace />} />
          <Route path="/register" element={<Navigate to="/student/register" replace />} />

          {/* Public Educational Website Pages (Each item in top navbar has its own dedicated page) */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/about-us" element={<Navigate to="/about" replace />} />
            <Route path="/subjects" element={<SubjectsPublicPage />} />
            <Route path="/teachers" element={<TeachersPublicPage />} />
            <Route path="/results" element={<ResultsPublicPage />} />
            <Route path="/news" element={<NewsPublicPage />} />
            <Route path="/news-events" element={<Navigate to="/news" replace />} />
            <Route path="/gallery" element={<GalleryPublicPage />} />
            <Route path="/contact" element={<ContactPublicPage />} />
          </Route>

          {/* Student Portal Routes (All wrapped with Sidebar & StudentProvider) */}
          <Route
            element={
              <StudentProtectedRoute>
                <StudentLayout />
              </StudentProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/courses" element={<StudentCoursesPage />} />
            <Route path="/courses/:id" element={<CourseDetailPage />} />
            <Route path="/my-learning" element={<MyLearningPage />} />
            <Route path="/classes" element={<StudentClassesPage />} />
            <Route path="/my-results" element={<ResultsPage />} />
            <Route path="/student/results" element={<ResultsPage />} />
            <Route path="/exams" element={<ExamsPage />} />
            <Route path="/exam-papers" element={<ExamPapersPage />} />
            <Route path="/certificates" element={<Navigate to="/exams" replace />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/noticeboard" element={<NoticeboardPage />} />
            <Route path="/chat" element={<StudentChatPage />} />
            <Route path="/messages" element={<StudentChatPage />} />
            <Route path="/teacher-chat" element={<StudentChatPage />} />
            <Route path="/exam-registration" element={<ExamRegistrationPage />} />
            <Route path="/id-card" element={<StudentIdCardPage />} />
            <Route path="/student-id-card" element={<Navigate to="/id-card" replace />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* Admin Authentication */}
          <Route path="/admin/login" element={<LoginPage />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin/Dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/subjects"
            element={
              <ProtectedRoute>
                <SubjectsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/class"
            element={
              <ProtectedRoute>
                <ClassPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/classes/view"
            element={
              <ProtectedRoute>
                <ClassesViewPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/employee"
            element={
              <ProtectedRoute>
                <EmployeePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/students"
            element={
              <ProtectedRoute>
                <StudentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/salary"
            element={
              <ProtectedRoute>
                <SalaryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/expenses"
            element={
              <ProtectedRoute>
                <ExpensesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/income"
            element={
              <ProtectedRoute>
                <IncomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/extra-income"
            element={
              <ProtectedRoute>
                <ExtraIncomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/payment"
            element={
              <ProtectedRoute>
                <PaymentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/student-activities"
            element={
              <ProtectedRoute>
                <StudentActivitiesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/marks"
            element={
              <ProtectedRoute>
                <MarksPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/exam"
            element={
              <ProtectedRoute>
                <ExamPage />
              </ProtectedRoute>
            }
          />
          <Route path="/admin" element={<Navigate to="/admin/Dashboard" replace />} />
          <Route path="/admin/*" element={<Navigate to="/admin/Dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  </NotificationProvider>
  </SettingsProvider>
</ThemeProvider>
);
};

export default App;
