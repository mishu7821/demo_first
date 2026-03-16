import React, { Suspense } from 'react';
import Spline from '@splinetool/react-spline';
import { DemoOne } from './demo';
import { ContactCardDemo } from '@/components/ui/contact-card-demo';
import './App.css';

// A placeholder scene from Spline community for demonstration
const SPLINE_SCENE_URL = "https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"; 

function App() {
  return (
    <>
      <div className="app-container">
        {/* 3D Background */}
        <div className="spline-container">
          <Suspense fallback={<div style={{color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%'}}>Loading 3D Scene...</div>}>
            <Spline scene={SPLINE_SCENE_URL} />
          </Suspense>
        </div>

        {/* UI Overlay */}
        <div className="overlay-ui">
          <div className="hero-content glass-panel animate-fade-in delay-1">
            <h1 className="hero-title animate-fade-in delay-2">
              Next Generation Web Experiences
            </h1>
            <p className="hero-subtitle animate-fade-in delay-3">
              Interact with stunning 3D environments directly in your browser. Beautiful, responsive, and blazingly fast.
            </p>
            <div className="animate-fade-in delay-3">
              <button className="cta-button" onClick={() => alert('Welcome to the future!')}>
                Explore Now
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Testimonials Section */}
      <section className="min-h-screen bg-background text-foreground py-20 flex flex-col justify-center items-center overflow-hidden w-full">
        <div className="w-full px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">Loved by Industry Leaders</h2>
          <DemoOne />
        </div>
      </section>
      {/* Contact section intentionally rendered last */}
      <section className="min-h-screen bg-background text-foreground py-20 flex flex-col justify-center items-center w-full">
        <div className="w-full px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">Contact Us</h2>
          <ContactCardDemo />
        </div>
      </section>
    </>
  );
}

export default App;
