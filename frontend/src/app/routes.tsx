import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { ProgramsPage } from '../pages/ProgramsPage';
import { LearningJourneyPage } from '../pages/LearningJourneyPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { SchoolsPage } from '../pages/SchoolsPage';
import { WorkshopsPage } from '../pages/WorkshopsPage';
import { OnlineLearningPage } from '../pages/OnlineLearningPage';
import { OfflineLearningPage } from '../pages/OfflineLearningPage';
import { StudentsPage } from '../pages/StudentsPage';
import { ParentsPage } from '../pages/ParentsPage';
import { EnrollmentPage } from '../pages/EnrollmentPage';
import { BookDemoPage } from '../pages/BookDemoPage';
import { ContactPage } from '../pages/ContactPage';
import { PrivacyPolicyPage } from '../pages/PrivacyPolicyPage';
import { TermsAndConditionsPage } from '../pages/TermsAndConditionsPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ComputerFundamentalsPage } from '../pages/programs/ComputerFundamentalsPage';
import { CodingPage } from '../pages/programs/CodingPage';
import { WebDevelopmentPage } from '../pages/programs/WebDevelopmentPage';
import { NetworkingPage } from '../pages/programs/NetworkingPage';
import { ElectronicsPage } from '../pages/programs/ElectronicsPage';
import { RoboticsPage } from '../pages/programs/RoboticsPage';
import { ArtificialIntelligencePage } from '../pages/programs/ArtificialIntelligencePage';
import { InnovationProjectsPage } from '../pages/programs/InnovationProjectsPage';
import { RainDetectionPage } from '../pages/projects/RainDetectionPage';
import { FireDetectionPage } from '../pages/projects/FireDetectionPage';
import { RobotCarPage } from '../pages/projects/RobotCarPage';
import { SmartIrrigationPage } from '../pages/projects/SmartIrrigationPage';
import { ObstacleAvoidingRobotPage } from '../pages/projects/ObstacleAvoidingRobotPage';
import { SmartHomePage } from '../pages/projects/SmartHomePage';
import { PythonProjectsPage } from '../pages/projects/PythonProjectsPage';
import { WebProjectsPage } from '../pages/projects/WebProjectsPage';
import { SchoolTechnologyProgramsPage } from '../pages/schools/SchoolTechnologyProgramsPage';
import { SchoolRoboticsLabPage } from '../pages/schools/SchoolRoboticsLabPage';
import { SchoolWorkshopsPage } from '../pages/schools/SchoolWorkshopsPage';
import { SchoolPartnershipModelPage } from '../pages/schools/SchoolPartnershipModelPage';
import { SchoolContactPage } from '../pages/schools/SchoolContactPage';

// Consolidated Admin Module
import {
  AdminProtectedRoute,
  AdminLoginPage,
  AdminDashboardPage,
  AdminStudentInquiriesPage,
  AdminDemoRequestsPage,
  AdminSchoolInquiriesPage,
  AdminContactMessagesPage,
  AdminFollowUpsPage,
  AdminEmailsPage,
  AdminProfilePage,
  AdminSettingsPage,
} from '../admin';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route
            path="/programs/computer-fundamentals"
            element={<ComputerFundamentalsPage />}
          />
          <Route path="/programs/coding" element={<CodingPage />} />
          <Route path="/programs/web-development" element={<WebDevelopmentPage />} />
          <Route path="/programs/networking" element={<NetworkingPage />} />
          <Route path="/programs/electronics" element={<ElectronicsPage />} />
          <Route
            path="/programs/electronics-iot"
            element={<Navigate to="/programs/electronics" replace />}
          />
          <Route path="/programs/robotics" element={<RoboticsPage />} />
          <Route
            path="/programs/artificial-intelligence"
            element={<ArtificialIntelligencePage />}
          />
          <Route
            path="/programs/innovation-projects"
            element={<InnovationProjectsPage />}
          />
          <Route path="/learning-journey" element={<LearningJourneyPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/rain-detection" element={<RainDetectionPage />} />
          <Route path="/projects/fire-detection" element={<FireDetectionPage />} />
          <Route path="/projects/robot-car" element={<RobotCarPage />} />
          <Route path="/projects/smart-irrigation" element={<SmartIrrigationPage />} />
          <Route
            path="/projects/obstacle-avoiding-robot"
            element={<ObstacleAvoidingRobotPage />}
          />
          <Route path="/projects/smart-home" element={<SmartHomePage />} />
          <Route path="/projects/python-projects" element={<PythonProjectsPage />} />
          <Route path="/projects/web-projects" element={<WebProjectsPage />} />
          <Route path="/schools" element={<SchoolsPage />} />
          <Route
            path="/schools/technology-programs"
            element={<SchoolTechnologyProgramsPage />}
          />
          <Route path="/schools/robotics-lab" element={<SchoolRoboticsLabPage />} />
          <Route path="/schools/workshops" element={<SchoolWorkshopsPage />} />
          <Route
            path="/schools/partnership-model"
            element={<SchoolPartnershipModelPage />}
          />
          <Route path="/schools/contact" element={<SchoolContactPage />} />
          <Route path="/workshops" element={<WorkshopsPage />} />
          <Route path="/online-learning" element={<OnlineLearningPage />} />
          <Route path="/offline-learning" element={<OfflineLearningPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/parents" element={<ParentsPage />} />
          <Route path="/enroll" element={<EnrollmentPage />} />
          <Route path="/book-demo" element={<BookDemoPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />

          {/* Admin & CRM Control Panel Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route
            path="/admin/dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboardPage />
              </AdminProtectedRoute>
            }
          />
          <Route path="/admin/inquiries" element={<Navigate to="/admin/inquiries/students" replace />} />
          <Route
            path="/admin/inquiries/students"
            element={
              <AdminProtectedRoute>
                <AdminStudentInquiriesPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/inquiries/demos"
            element={
              <AdminProtectedRoute>
                <AdminDemoRequestsPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/inquiries/schools"
            element={
              <AdminProtectedRoute>
                <AdminSchoolInquiriesPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/inquiries/contacts"
            element={
              <AdminProtectedRoute>
                <AdminContactMessagesPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/follow-ups"
            element={
              <AdminProtectedRoute>
                <AdminFollowUpsPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/emails"
            element={
              <AdminProtectedRoute>
                <AdminEmailsPage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/profile"
            element={
              <AdminProtectedRoute>
                <AdminProfilePage />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <AdminProtectedRoute>
                <AdminSettingsPage />
              </AdminProtectedRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}
