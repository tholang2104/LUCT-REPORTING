import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Components - Core
import NavigationBar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

// Components - Reports
import ReportForm from './pages/ReportForm';
import ReportsList from './pages/ReportsList';
import ComprehensiveReports from './pages/ComprehensiveReports';

// Components - Management
import Courses from './pages/Courses';
import Classes from './pages/Classes';

// Components - Analytics & Monitoring
import Analytics from './pages/Analytics';
import Monitoring from './pages/Monitoring';
import DatabaseView from './pages/DatabaseView';

// Components - Ratings (Choose one set, remove duplicates)
import StudentRatingView from './pages/StudentRatingView';
import LecturerRatingView from './pages/LecturerRatingView';
import PRLRatingView from './pages/PRLRatingView';

function App() {
  return (
    <Router>
      <div className="App">
        <NavigationBar />
        <Routes>
          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Dashboard />} />
          
          {/* Reports */}
          <Route path="/report-form" element={<ReportForm />} />
          <Route path="/reports" element={<ReportsList />} />
          <Route path="/comprehensive-reports" element={<ComprehensiveReports />} />
          
          {/* Management */}
          <Route path="/courses" element={<Courses />} />
          <Route path="/classes" element={<Classes />} />
          
          {/* Analytics & Monitoring */}
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/database-view" element={<DatabaseView />} />
          
          {/* Ratings - Organized by user role */}
          <Route path="/student-ratings" element={<StudentRatingView />} />
          <Route path="/lecturer-ratings" element={<LecturerRatingView />} />
          <Route path="/prl-ratings" element={<PRLRatingView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;