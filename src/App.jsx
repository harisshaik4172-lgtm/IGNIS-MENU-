import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Layout from './components/Layout';
import Hero from './components/Hero';
import MenuBrowser from './components/MenuBrowser';

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-charcoal flex flex-col justify-center items-center p-8"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="text-5xl font-serif gold-text-gradient tracking-[0.4em] mb-4">
          IGNIS
        </h1>
        <div className="h-0.5 w-12 bg-molten-gold mx-auto animate-glow" />
      </motion.div>
    </motion.div>
  );
};

function App() {
  const [view, setView] = useState('splash'); // splash, home, menu

  return (
    <Layout>
      <AnimatePresence mode="wait">
        {view === 'splash' && (
          <SplashScreen key="splash" onFinish={() => setView('home')} />
        )}
        
        {view === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <Hero onExplore={() => setView('menu')} />
          </motion.div>
        )}

        {view === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <MenuBrowser onBack={() => setView('home')} />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}

export default App;
