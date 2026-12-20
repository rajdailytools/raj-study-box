import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CountriesPage } from './pages/CountriesPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import { CountryPage } from './pages/CountryPage';
import { CategoryPage } from './pages/CategoryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { getPublishedTools } from './data/tools';

export default function App() {
  const publishedTools = getPublishedTools();

  return (
    <ThemeProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            {/* Core & Directory Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/tools" element={<AllToolsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/countries" element={<CountriesPage />} />
            <Route path="/saved" element={<SavedToolsPage />} />
            <Route path="/country/:slug" element={<CountryPage />} />
            <Route path="/country/:slug/" element={<CountryPage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/category/:slug/" element={<CategoryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />

            {/* All Published Study Tool Routes */}
            {publishedTools.map((tool) => (
              <Route
                key={tool.slug}
                path={`/tools/${tool.slug}`}
                element={<ToolDetailPage slug={tool.slug} />}
              />
            ))}

            {/* Custom 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
