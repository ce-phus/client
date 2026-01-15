import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Home, BookingPolicyUI, BookingUI, PotteryProcess, FAQPage, BookingStatusUI, PackageUI, BookingPolicy } from './pages'
import { SplashScreen, Navbar, Footer } from './components'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
  <HelmetProvider>
    <Router>
      {!showSplash && (
        <>
        <Navbar />
          <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booking" element={<BookingUI />} />
          <Route path="/pottery-process" element={<PotteryProcess />} />
          <Route path="/booking-history" element={<BookingStatusUI />} />
          <Route path="/qa" element={<FAQPage />} />
          <Route path="/packages" element={<PackageUI />} />
          <Route path="/booking-policy" element={<BookingPolicy />} />
        </Routes>
        <Footer />
        </>
        
      )}

      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen
            key="splash"
            onFinish={() => setShowSplash(false)}
          />
        )}
      </AnimatePresence>
    </Router>
  </HelmetProvider>
);
}

export default App
