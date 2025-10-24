import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import { LanguageProvider } from './hooks/useLanguage.tsx';

export default function App() {
  return (
    <LanguageProvider defaultLanguage="ja">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/other" element={<div className="text-center text-xl">Other Page - Coming Soon</div>} />
      </Routes>
    </LanguageProvider>
  );
}
