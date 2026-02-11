import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import image from '@/assets/image.png';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(footerRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        opacity: 1,
        y: 0,
        duration: 0.8,
      });

      const items = footerRef.current?.querySelectorAll('[data-scroll]');
      items?.forEach((item, index) => {
        gsap.to(item, {
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.1,
        });
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800/50 backdrop-blur-sm overflow-hidden"
      style={{ willChange: 'transform, opacity', opacity: 1, transform: 'translateY(0)' }}
    >
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          maskImage: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,1) 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,1) 100%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div data-scroll>
            <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <span className="text-blue-400 font-bold">AI</span>
              </span>
              Luxury AI
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              AI-Automated Reels Marketing. Transform your social media presence with intelligent content automation.
            </p>
          </div>

          <div data-scroll>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navigate</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-slate-400 hover:text-emerald-400 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/learn-more" className="text-slate-400 hover:text-emerald-400 transition-colors text-sm">
                  Learn More
                </Link>
              </li>
              <li>
                <a href="https://calendly.com/luxereelspersonal/30min" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors text-sm">
                  Book a Call
                </a>
              </li>
            </ul>
          </div>

          <div data-scroll>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              <li className="text-slate-400 text-sm">Automated Reels Creation</li>
              <li className="text-slate-400 text-sm">Content Strategy & Planning</li>
              <li className="text-slate-400 text-sm">Multi-Platform Publishing</li>
              <li className="text-slate-400 text-sm">Analytics & Optimization</li>
              <li className="text-slate-400 text-sm">Brand Voice Development</li>
            </ul>
          </div>

          <div data-scroll>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Connect</h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/luxereels.ai/?__pwa=1" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors group">
                <Instagram className="w-5 h-5 text-slate-400 group-hover:text-emerald-400" />
              </a>
              <a href="https://www.tiktok.com/@luxereels" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors group">
                <TrendingUp className="w-5 h-5 text-slate-400 group-hover:text-emerald-400" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © 2026 Luxury AI Reels Marketing. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="text-slate-500 hover:text-emerald-400 transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-slate-500 hover:text-emerald-400 transition-colors text-sm">
                Terms of Service
              </Link>
              <Link to="/contact" className="text-slate-500 hover:text-emerald-400 transition-colors text-sm">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
