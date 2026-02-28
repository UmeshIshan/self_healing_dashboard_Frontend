import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate } from
'react-router-dom';
import { DashboardLayout } from './pages/DashboardLayout';
import { LoginPage } from './pages/LoginPage';
import { TestExecutionPage } from './pages/TestExecutionPage';
import { LogsPage } from './pages/LogsPage';
import { StatisticsPage } from './pages/StatisticsPage';
export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="tests" element={<TestExecutionPage />} />
          <Route path="logs" element={<LogsPage />} />
          <Route path="stats" element={<StatisticsPage />} />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>);

}