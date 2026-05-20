import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header'; // Aapka Header component

const Layout = ({ children }) => {
  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="pt-28 p-10">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;