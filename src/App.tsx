/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { SponsorsSection } from './components/SponsorsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-black">
      {/* Top Motorsport Navigation */}
      <Navbar />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 1. Hero / Home Section */}
        <HeroSection />

        {/* 2. About the Team Section */}
        <AboutSection />

        {/* 3. Photo Gallery */}
        <GallerySection />

        {/* 4. Sponsors & Partnerships */}
        <SponsorsSection />

        {/* 5. Contact Section */}
        <ContactSection />
      </main>

      {/* 7. Modern Motorsport Footer */}
      <Footer />
    </div>
  );
}
