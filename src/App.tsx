import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import Home from '@/pages/Home';
import LearnMore from '@/pages/LearnMore';
import Blueprint from '@/pages/Blueprint';
import BlueprintSuccess from '@/pages/BlueprintSuccess';
import SupportOnboarding from '@/pages/SupportOnboarding';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import Contact from '@/pages/Contact';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learn-more" element={<LearnMore />} />
          <Route path="/blueprint" element={<Blueprint />} />
          <Route path="/blueprint/success" element={<BlueprintSuccess />} />
          <Route path="/support-onboarding" element={<SupportOnboarding />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
}

export default App;
