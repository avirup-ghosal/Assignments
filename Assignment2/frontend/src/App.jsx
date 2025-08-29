import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TemplateSelector from './pages/TemplateSelector';
import PortfolioForm from './pages/PortfolioForm';
import ProfileListPage from './pages/ProfileListPage';
import PortfolioPage from './pages/PortfolioPage';
import EditProfilePage from './pages/EditProfilePage';

const App = () => {
 return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TemplateSelector />} />
        <Route path="/create" element={<PortfolioForm />} />
        <Route path="/profiles" element={<ProfileListPage />} />
        <Route path="/portfolio/:id" element={<PortfolioPage />} />
        <Route path="/edit/:id" element={<EditProfilePage />} /> {/* <-- Add this route */}
      </Routes>
    </BrowserRouter>
  );
};

export default App;