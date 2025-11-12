import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import WelcomePage from './components/WelcomePage';
import BoilerApplicationPage from './components/BoilerApplicationPage';
import { Header } from './components/Header';
import Footer from './components/Footer';

export type Page = 'dashboard' | 'application' | 'status' | 'manufacturer' | 'erector' | 'account' | 'faq' | 'help';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const navigate = (page: Page) => {
    setCurrentPage(page);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }
  
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <WelcomePage />;
      case 'application':
        return <BoilerApplicationPage onApplicationSubmit={() => setCurrentPage('dashboard')} />;
      default:
        return (
            <div className="container mx-auto my-8 p-8 text-center bg-white rounded-lg shadow-lg">
                <h1 className="text-2xl font-bold text-gray-700">Under Construction</h1>
                <p className="text-gray-500 mt-2">The page for <span className="font-medium capitalize">{currentPage}</span> is coming soon!</p>
            </div>
        );
    }
  };

  return (
      <div className="min-h-screen flex flex-col bg-gray-200 font-sans">
          <Header onLogout={handleLogout} onNavigate={navigate} currentPage={currentPage} />
          <main className="flex-grow">
              {renderPage()}
          </main>
          <Footer />
      </div>
  );
}

export default App;