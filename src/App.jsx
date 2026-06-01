import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UsersList from './pages/UsersList';
import UserForm from './pages/UserForm';          // ← única importação
import LeaveRequestsList from './pages/LeaveRequestsList';
import LeaveRequestForm from './pages/LeaveRequestForm';
import CalendarView from './pages/CalendarView';
import Unauthorized from './pages/Unauthorized';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/leave-requests" element={<LeaveRequestsList />} />
              <Route path="/leave-requests/new" element={<LeaveRequestForm />} />
              <Route path="/leave-requests/edit/:id" element={<LeaveRequestForm />} />
              <Route path="/calendar" element={<CalendarView />} />

              <Route path="/users" element={
                <ProtectedRoute requiredRole="ADMIN">
                  <UsersList />
                </ProtectedRoute>
              } />
              <Route path="/users/new" element={
                <ProtectedRoute requiredRole="ADMIN">
                  <UserForm />
                </ProtectedRoute>
              } />
              <Route path="/users/edit/:id" element={
                <ProtectedRoute requiredRole="ADMIN">
                  <UserForm />
                </ProtectedRoute>
              } />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;