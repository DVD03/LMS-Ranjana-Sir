import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CoursesPage from './pages/client/CoursesPage';
import ClassesPage from './pages/client/ClassesPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import LoginPage from './pages/admin/LoginPage';
import SubjectsPage from './pages/admin/SubjectsPage';
import EmployeePage from './pages/admin/EmployeePage';
import AttendancePage from './pages/admin/AttendancePage';
import LeaveRequestsPage from './pages/admin/LeaveRequestsPage';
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
import ExamPaperPage from './pages/admin/ExamPaperPage';
import StudentActivitiesPage from './pages/admin/StudentActivitiesPage';
import ProfilePage from './pages/admin/ProfilePage';
import SocialAnalyticsPage from './pages/admin/SocialAnalyticsPage';
import DataAnalyticsPage from './pages/admin/DataAnalyticsPage';
import NoticePage from './pages/admin/NoticePage';
import AdminChatPage from './pages/admin/AdminChatPage';
import ProtectedRoute from './components/ProtectedRoute';
import { NotificationProvider } from './context/NotificationContext';
import { SettingsProvider } from './context/SettingsContext';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Portal Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          backgroundColor: '#f8fafc',
          padding: '2rem',
          fontFamily: 'system-ui, sans-serif'
        }}>
          <div style={{
            maxWidth: '520px',
            width: '100%',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            padding: '2rem',
            boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
            border: '1px solid #e2e8f0',
            textAlign: 'center'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: '#fee2e2',
              color: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}>!</div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
              Something went wrong loading this page
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.5rem' }}>
              {this.state.error?.message || 'An unexpected error occurred while rendering this page.'}
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.reload();
              }}
              style={{
                backgroundColor: '#0284c7',
                color: '#ffffff',
                border: 'none',
                padding: '0.65rem 1.25rem',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.875rem',
                cursor: 'pointer'
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const App = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <NotificationProvider>
          <SettingsProvider>
          <Router>
            <div className="app">
            <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/classes" element={<ClassesPage />} />
          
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
            path="/admin/data-analytics" 
            element={
              <ProtectedRoute>
                <DataAnalyticsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/data_analytics" 
            element={
              <ProtectedRoute>
                <DataAnalyticsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/analytics" 
            element={
              <ProtectedRoute>
                <DataAnalyticsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/social-analytics" 
            element={
              <ProtectedRoute>
                <SocialAnalyticsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/social_analytics" 
            element={
              <ProtectedRoute>
                <SocialAnalyticsPage />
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
            path="/admin/attendance" 
            element={
              <ProtectedRoute>
                <AttendancePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/leave-requests" 
            element={
              <ProtectedRoute>
                <LeaveRequestsPage />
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
            path="/admin/chat" 
            element={
              <ProtectedRoute>
                <AdminChatPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/messages" 
            element={
              <ProtectedRoute>
                <AdminChatPage />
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
          <Route 
            path="/admin/exam-papers" 
            element={
              <ProtectedRoute>
                <ExamPaperPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/profile" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/notices" 
            element={
              <ProtectedRoute>
                <NoticePage />
              </ProtectedRoute>
            } 
          />
          <Route path="/admin" element={<Navigate to="/admin/Dashboard" replace />} />
          <Route path="/admin/*" element={<Navigate to="/admin/Dashboard" replace />} />
        </Routes>
      </div>
    </Router>
    </SettingsProvider>
  </NotificationProvider>
</ThemeProvider>
</ErrorBoundary>
);
};

export default App;