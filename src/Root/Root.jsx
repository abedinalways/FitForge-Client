import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';
import Footer from '../Components/Footer';




const Root = () => {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* ✅ Sticky Header */}
      <header className="sticky top-0 z-50">
        <Header />
      </header>

      {/* ✅ Main content grows & pushes footer down */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* ✅ Footer always at bottom */}
      <Footer />
    </div>
    
  );
};

export default Root;