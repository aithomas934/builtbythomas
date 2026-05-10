import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './lib/i18n';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { WorkPage } from './pages/WorkPage';
import { ServicesPage } from './pages/ServicesPage';
import { PricingPage } from './pages/PricingPage';
import { ProcessPage } from './pages/ProcessPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { WebsiteScanPage } from './pages/WebsiteScanPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminLayout } from './components/admin/AdminLayout';
import { AuthGuard } from './components/admin/AuthGuard';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminLeads } from './pages/admin/AdminLeads';
import { AdminProjects } from './pages/admin/AdminProjects';
import { AdminUploads } from './pages/admin/AdminUploads';
import { AdminTestimonials } from './pages/admin/AdminTestimonials';
import { AdminFAQ } from './pages/admin/AdminFAQ';
import { AdminPricing } from './pages/admin/AdminPricing';
import { AdminServices } from './pages/admin/AdminServices';
import { AdminBlog } from './pages/admin/AdminBlog';
import { AdminIndustries } from './pages/admin/AdminIndustries';
import { AdminCalculator } from './pages/admin/AdminCalculator';
import { AdminBookings } from './pages/admin/AdminBookings';
import { AdminNewsletter } from './pages/admin/AdminNewsletter';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { ScrollToTop } from './components/ui/ScrollToTop';

import { AdminPages } from './pages/admin/AdminPages';
import { AdminNavigation } from './pages/admin/AdminNavigation';
import { CMSPage } from './pages/CMSPage';
import { AdminSettings } from './pages/admin/AdminSettings';

export default function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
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
                    <Route path="/pricing" element={<AdminPricing />} />
                    <Route path="/blog" element={<AdminBlog />} />
                    <Route path="/industries" element={<AdminIndustries />} />
                    <Route path="/pages" element={<AdminPages />} />
                    <Route path="/navigation" element={<AdminNavigation />} />
                    <Route path="/testimonials" element={<AdminTestimonials />} />
                    <Route path="/faqs" element={<AdminFAQ />} />
                    <Route path="/demos" element={<div className="glass p-10 rounded-[3rem] border-white/5 text-center text-white/40 italic">Demo Cards CMS Coming Soon</div>} />
                    <Route path="/leads" element={<AdminLeads />} />
                    <Route path="/bookings" element={<AdminBookings />} />
                    <Route path="/newsletter" element={<AdminNewsletter />} />
                    <Route path="/scans" element={<div className="glass p-10 rounded-[3rem] border-white/5 text-center text-white/40 italic">Website Scans Coming Soon</div>} />
                    <Route path="/calculator" element={<AdminCalculator />} />
                    <Route path="/automotive" element={<div className="glass p-10 rounded-[3rem] border-white/5 text-center text-white/40 italic">Automotive CMS Coming Soon</div>} />
                    <Route path="/settings" element={<AdminSettings />} />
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
                    <Route path="/work/:slug" element={<ProjectDetailPage />} />
                    <Route path="/insights" element={<BlogPage />} />
                    <Route path="/insights/:slug" element={<BlogDetailPage />} />
                    <Route path="/industries" element={<IndustriesPage />} />
                    <Route path="/industries/:slug" element={<IndustryDetailPage />} />
                    <Route path="/calculator" element={<CalculatorPage />} />
                    <Route path="/website-scan" element={<WebsiteScanPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/pricing" element={<PricingPage />} />
                    <Route path="/process" element={<ProcessPage />} />
                    <Route path="/about" element={<AboutPage />} />
                     <Route path="/contact" element={<ContactPage />} />
                    <Route path="/:slug" element={<CMSPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </main>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
    </HelmetProvider>
  );
}
