import React from 'react';
import { ThemeProvider } from './ThemeContext';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { Specialties } from './Specialties';
import { Projects } from './Projects';
import { About } from './About';
import { Contact } from './Contact';
import { Footer } from './Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#06080A] dark:text-slate-100 transition-colors duration-200">
        <Navbar />
        <main>
          <Hero />
          <Specialties />
          <Projects />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
