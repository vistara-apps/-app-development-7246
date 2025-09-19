import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 glass-card border-b border-white/10">
        <div className="max-w-lg mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">E</span>
            </div>
            <span className="font-semibold">Energy Flow</span>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-12 pb-6">
        <div className="max-w-lg mx-auto px-4 text-center text-text-secondary text-sm">
          <p>Building better habits, one micro-step at a time</p>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;