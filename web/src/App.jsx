import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import { ToastContainer } from 'react-toastify';
import Login from './pages/Login';
import UserProtectWrapper from './wrapper/UserProtectWrapper';

function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/login" replace />} />
          <Route
            path="dashboard"
            element={
              <UserProtectWrapper>
                <Dashboard />
              </UserProtectWrapper>
            }
          />
          <Route
            path="settings"
            element={
              <UserProtectWrapper>
                <Settings />
              </UserProtectWrapper>
            }
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
