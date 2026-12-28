import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CatalogPage } from './pages/CatalogPage';
import { DemoPage } from './pages/DemoPage';
import { DevicePage } from './pages/DevicePage';
import { KitPage } from './pages/KitPage';
import { ScreenPage } from './pages/ScreenPage';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<CatalogPage theme={theme} onThemeChange={setTheme} />} />
        <Route path="/screens/:slug" element={<ScreenPage theme={theme} onThemeChange={setTheme} />} />
        <Route path="/device" element={<DevicePage theme={theme} onThemeChange={setTheme} />} />
        <Route path="/demo" element={<DemoPage theme={theme} onThemeChange={setTheme} />} />
        <Route path="/kit" element={<KitPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
