import React, { useState } from 'react';
import { Home, Product, UseCases, Docs, Community, Enterprise, Pricing } from './pages';
import Layout from './components/Layout';

type PageType = 'home' | 'product' | 'use-cases' | 'docs' | 'community' | 'enterprise' | 'pricing';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'product':
        return <Product />;
      case 'use-cases':
        return <UseCases />;
      case 'docs':
        return <Docs />;
      case 'community':
        return <Community />;
      case 'enterprise':
        return <Enterprise />;
      case 'pricing':
        return <Pricing />;
      default:
        return <Home />;
    }
  };

  return (
    <Layout currentPage={currentPage} setCurrentPage={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default App;