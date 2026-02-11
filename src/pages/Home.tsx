import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { DottedSurface } from "@/components/ui/dotted-surface";

export default function Home() {
  return (
    <div className="w-screen min-h-screen flex flex-col relative bg-slate-950">
      <section className="relative flex items-center justify-center min-h-screen overflow-hidden">
        <DottedSurface />
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <Badge className="mb-6 bg-white/10 hover:bg-white/15 text-emerald-300 backdrop-blur-md border border-white/20 uppercase tracking-wider font-medium flex items-center gap-2 px-4 py-1.5">
            <span className="text-[10px] font-light tracking-[0.18em] text-emerald-100/80">
              Growth
            </span>
            <span className="h-1 w-1 rounded-full bg-emerald-200/60" />
            <span className="text-xs font-light tracking-tight text-emerald-200">
              AUTOMATE
            </span>
          </Badge>

          <h1 className="text-5xl md:text-7xl max-w-4xl font-light tracking-tight text-white mb-4">
            AI-Automated Reels Marketing
          </h1>

          <p className="text-emerald-50/80 text-lg max-w-2xl mx-auto mb-10 font-light">
            Grow your brand with AI-powered content creation. Stop wasting time on manual posting and let our automated system generate viral-ready reels for Instagram, TikTok, and YouTube Shorts
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button className="px-8 py-3 rounded-xl text-base font-medium backdrop-blur-lg bg-emerald-400/80 hover:bg-emerald-300/80 shadow-lg transition-all cursor-pointer text-white" asChild>
              <a href="https://calendly.com/luxereelspersonal/30min" target="_blank" rel="noopener noreferrer">Book Call</a>
            </Button>
            <Button variant="outline" className="px-8 py-3 rounded-xl text-base font-medium border-white/30 text-white hover:bg-white/10 backdrop-blur-lg transition-all cursor-pointer" asChild>
              <Link to="/learn-more">Learn More</Link>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-6 text-xs font-light tracking-tight text-emerald-100/70">
            <li className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-emerald-200/60" />
              Viral-Ready Content
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-emerald-200/60" />
              24/7 Posting Automation
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-emerald-200/60" />
              Multi-Platform Distribution
            </li>
          </ul>
        </div>
      </section>
      <HowItWorks />
      <Footer />
    </div>
  );
}
