import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { WorkPage } from './pages/WorkPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProcessPage } from './pages/ProcessPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminLayout } from './components/admin/AdminLayout';
import { AuthGuard } from './components/admin/AuthGuard';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminLeads } from './pages/admin/AdminLeads';
import { AdminProjects } from './pages/admin/AdminProjects';
import { AdminUploads } from './pages/admin/AdminUploads';
import { AdminTestimonials } from './pages/admin/AdminTestimonials';
import { AdminFAQ } from './pages/admin/AdminFAQ';
import { AdminServices } from './pages/admin/AdminServices';
import { ScrollToTop } from './components/ui/ScrollToTop';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen selection:bg-primary selection:text-white overflow-x-hidden">
        <Routes>
          {/* Admin Login - No Header/Footer */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Routes - With AdminLayout and AuthGuard */}
          <Route path="/admin/*" element={
            <AuthGuard>
              <AdminLayout>
                <Routes>
                  <Route path="/" element={<AdminDashboard />} />
                  <Route path="/uploads" element={<AdminUploads />} />
                  <Route path="/projects" element={<AdminProjects />} />
                  <Route path="/services" element={<AdminServices />} />
                  <Route path="/industries" element={<div className="glass p-10 rounded-[3rem] border-white/5 text-center text-white/40 italic">Industries CMS Coming Soon</div>} />
                  <Route path="/testimonials" element={<AdminTestimonials />} />
                  <Route path="/faqs" element={<AdminFAQ />} />
                  <Route path="/demos" element={<div className="glass p-10 rounded-[3rem] border-white/5 text-center text-white/40 italic">Demo Cards CMS Coming Soon</div>} />
                  <Route path="/leads" element={<AdminLeads />} />
                  <Route path="/scans" element={<div className="glass p-10 rounded-[3rem] border-white/5 text-center text-white/40 italic">Website Scans Coming Soon</div>} />
                  <Route path="/calculator" element={<div className="glass p-10 rounded-[3rem] border-white/5 text-center text-white/40 italic">Calculator Data Coming Soon</div>} />
                  <Route path="/automotive" element={<div className="glass p-10 rounded-[3rem] border-white/5 text-center text-white/40 italic">Automotive CMS Coming Soon</div>} />
                  <Route path="/settings" element={<div className="glass p-10 rounded-[3rem] border-white/5 text-center text-white/40 italic">Settings Coming Soon</div>} />
                </Routes>
              </AdminLayout>
            </AuthGuard>
          } />

          {/* Public Routes */}
          <Route path="*" element={
            <>
              <Header />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/work" element={<WorkPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/process" element={<ProcessPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                </Routes>
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}
