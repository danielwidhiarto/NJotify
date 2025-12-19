import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './routes/LoginPage/Login';
import Register from './routes/RegisterPage/Register';
import Home from './routes/HomeListenerPage/Home';
import './index.css';
import ActivationPage from './routes/ActivateAccountPage/ActivateAccount';
import ForgotPassword from './routes/ForgotPasswordPage/ForgotPassword';
import ResetPassword from './routes/ResetPasswordPage/ResetPassword';
import ProfilePage from './routes/ProfilePage/ProfilePage';
import EditProfile from './routes/EditProfilePage/EditProfile';
import SettingsPage from './routes/SettingsPage/Settings';
import TrackPage from './routes/TrackPage/Track';
import NotificationSettings from './routes/NotificationSettingPage/NotificationSettings';
import GetVerifiedPage from './routes/GetVerifiedPage/GetVerified';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { createRoot } from 'react-dom/client';
import AdminPage from './routes/AdminPendingRequestPage/AdminPendingRequest';

const container = document.getElementById("root");
const root = createRoot(container!);

root.render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId="777912629310-2aqjjt2u4lr2s2drqd75mdoi5u3iet78.apps.googleusercontent.com">
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/activate" element={<ActivationPage />} />
          <Route path="/track" element={<TrackPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/account-profile" element={<ProfilePage />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/notification-settings" element={<NotificationSettings />} />
          <Route path="/get-verified" element={<GetVerifiedPage />} />
          <Route path="/admin_page" element={<AdminPage />} />
        </Routes>
      </Router>
    </GoogleOAuthProvider>
  </React.StrictMode>,
);