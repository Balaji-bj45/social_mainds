import React, { useRef, useState, useEffect } from "react";
import { ArrowRight, Play, Pause, Instagram, Volume2, VolumeX } from "lucide-react";
import herovideo from "../assets/hero1.mp4";

function Hero() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const playVideo = async () => {
        try {
          video.muted = true;
          await video.play();
          setIsPlaying(true);
        } catch (error) {
          setIsPlaying(false);
        }
      };
      playVideo();
      const handleEnded = () => { video.currentTime = 0; video.play(); };
      video.addEventListener('ended', handleEnded);
      return () => video.removeEventListener('ended', handleEnded);
    }
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      isPlaying ? videoRef.current.pause() : videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section 
      
      className="  min-h-screen
        lg:min-h-[80vh] lg:h-[90vh] flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-white to-amber-50"
    >
      {/* Wave Animation Styles */}
      <style>{`
        @keyframes wave1 {
          0%, 100% { d: path('M0,160 C320,300 420,50 640,160 C860,270 1080,50 1280,160 L1280,320 L0,320 Z'); }
          50% { d: path('M0,160 C320,50 420,270 640,160 C860,50 1080,270 1280,160 L1280,320 L0,320 Z'); }
        }
        @keyframes wave2 {
          0%, 100% { d: path('M0,200 C280,100 400,280 640,180 C880,80 1000,260 1280,180 L1280,320 L0,320 Z'); }
          50% { d: path('M0,180 C280,280 400,80 640,200 C880,300 1000,100 1280,200 L1280,320 L0,320 Z'); }
        }
        @keyframes wave3 {
          0%, 100% { d: path('M0,220 C250,150 450,290 640,200 C830,110 1030,280 1280,200 L1280,320 L0,320 Z'); }
          50% { d: path('M0,200 C250,290 450,110 640,220 C830,330 1030,120 1280,220 L1280,320 L0,320 Z'); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        @keyframes ripple {
          0% { transform: scale(1); opacity: 0.4; }
          100% { transform: scale(2); opacity: 0; }
        }
        .wave-path1 { animation: wave1 10s ease-in-out infinite; }
        .wave-path2 { animation: wave2 12s ease-in-out infinite; }
        .wave-path3 { animation: wave3 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-ripple { animation: ripple 3s ease-out infinite; }
      `}</style>

      {/* Animated Waves at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-80 pointer-events-none">
        <svg 
          viewBox="0 0 1280 320" 
          className="absolute bottom-0 w-full"
          preserveAspectRatio="none"
        >
          <path 
            className="wave-path1" 
            fill="rgba(251, 191, 36, 0.1)"
            d="M0,160 C320,300 420,50 640,160 C860,270 1080,50 1280,160 L1280,320 L0,320 Z"
          />
        </svg>
        <svg 
          viewBox="0 0 1280 320" 
          className="absolute bottom-0 w-full"
          preserveAspectRatio="none"
        >
          <path 
            className="wave-path2" 
            fill="rgba(249, 115, 22, 0.08)"
            d="M0,200 C280,100 400,280 640,180 C880,80 1000,260 1280,180 L1280,320 L0,320 Z"
          />
        </svg>
        <svg 
          viewBox="0 0 1280 320" 
          className="absolute bottom-0 w-full"
          preserveAspectRatio="none"
        >
          <path 
            className="wave-path3" 
            fill="rgba(251, 191, 36, 0.05)"
            d="M0,220 C250,150 450,290 640,200 C830,110 1030,280 1280,200 L1280,320 L0,320 Z"
          />
        </svg>
      </div>

      {/* Top Waves (Inverted) */}
      <div className="absolute top-0 left-0 right-0 h-64 pointer-events-none transform rotate-180">
        <svg 
          viewBox="0 0 1280 320" 
          className="absolute bottom-0 w-full opacity-50"
          preserveAspectRatio="none"
        >
          <path 
            className="wave-path2" 
            fill="rgba(251, 191, 36, 0.06)"
            d="M0,200 C280,100 400,280 640,180 C880,80 1000,260 1280,180 L1280,320 L0,320 Z"
          />
        </svg>
      </div>

      {/* Floating Bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float-slow"
            style={{
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              left: `${5 + i * 8}%`,
              top: `${20 + (i % 4) * 20}%`,
              background: `radial-gradient(circle at 30% 30%, rgba(251, 191, 36, ${0.1 + Math.random() * 0.15}), rgba(249, 115, 22, ${0.05 + Math.random() * 0.1}))`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${5 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Ripple Effects */}
      <div className="absolute top-1/4 left-1/4 pointer-events-none">
        <div className="w-32 h-32 rounded-full border-2 border-amber-300/30 animate-ripple" />
        <div className="w-32 h-32 rounded-full border-2 border-amber-300/30 animate-ripple" style={{ animationDelay: '1s' }} />
        <div className="w-32 h-32 rounded-full border-2 border-amber-300/30 animate-ripple" style={{ animationDelay: '2s' }} />
      </div>
      <div className="absolute bottom-1/3 right-1/4 pointer-events-none">
        <div className="w-24 h-24 rounded-full border-2 border-orange-300/20 animate-ripple" />
        <div className="w-24 h-24 rounded-full border-2 border-orange-300/20 animate-ripple" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-amber-200/40 to-transparent rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-40 right-20 w-48 h-48 bg-gradient-to-br from-orange-200/30 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Main Content - Same as Option 1 */}
      <div className="max-w-7xl mx-auto px-6 pt-5 pb-5 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="text-center lg:text-left order-1 lg:order-1">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Making Brands <br />
              <span className=" text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
                Grow & Scale {" "} 
              </span>
                on Social Media
            </h1>

         <p className="text-lg sm:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
  At <span className="font-semibold text-gray-900">Social Minds Chennai</span>, we help brands grow and stand out
  through strategic social media marketing, scroll-stopping content, and data-driven SEO.
  Our goal is to turn visibility into engagement and followers into loyal customers.
</p>


            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <button
                onClick={() => scrollToSection("contact")}
                className="group w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-amber-500/30 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Start Your Growth
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="w-full sm:w-auto text-gray-700 px-8 py-4 rounded-full text-lg font-medium border-2 border-gray-200 hover:border-amber-500 hover:text-amber-500 hover:bg-amber-50 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                View Our Work
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-500">Brands Grown</div>
              </div>
              <div className="w-px h-12 bg-gray-200 hidden sm:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">1M+</div>
                <div className="text-sm text-gray-500">Reach Generated</div>
              </div>
              <div className="w-px h-12 bg-gray-200 hidden sm:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-500">Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full blur-3xl opacity-20 scale-75"></div>
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 border border-amber-200 rounded-full animate-pulse"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-96 h-96 border border-amber-100 rounded-full animate-pulse delay-500"></div>
            </div>

            <div className="relative z-10">
              <div className="relative bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800 rounded-[55px] p-[3px] shadow-2xl shadow-black/40">
                <div className="bg-black rounded-[52px] p-2">
                  <div className="relative bg-black rounded-[44px] overflow-hidden w-[280px] h-[580px]">
                    
                    <div className="absolute top-3 left-1/2 transform -translate-x-1/2 z-30">
                      <div className="bg-black w-28 h-8 rounded-full flex items-center justify-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gray-900 ring-1 ring-gray-700"></div>
                        <div className="w-2 h-2 rounded-full bg-gray-800"></div>
                      </div>
                    </div>

                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay loop muted playsInline>
                      <source src={herovideo} type="video/mp4" />
                    </video>

                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none"></div>

                    <div className="absolute top-14 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                          <Instagram className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white text-sm font-semibold drop-shadow-lg">Social Minds</span>
                      </div>
                      <div className="text-white text-xs bg-black/40 px-2 py-1 rounded-full backdrop-blur-sm">Reels</div>
                    </div>

                    <div className="absolute bottom-16 left-4 right-16">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-white text-sm font-semibold">Social Minds</span>
                        <span className="text-amber-400">✓</span>
                      </div>
                      <p className="text-white text-xs leading-relaxed line-clamp-2">
                        Transforming brands with creative content 🚀
                      </p>
                    </div>

                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
                      <div className="w-32 h-1 bg-white/60 rounded-full"></div>
                    </div>

                    <div className="absolute bottom-4 right-4 flex gap-2">
                      <button onClick={togglePlay} className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white">
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button onClick={toggleMute} className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white">
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="absolute -left-[2px] top-28 w-[3px] h-8 bg-gray-700 rounded-l-md"></div>
                <div className="absolute -left-[2px] top-44 w-[3px] h-14 bg-gray-700 rounded-l-md"></div>
                <div className="absolute -left-[2px] top-64 w-[3px] h-14 bg-gray-700 rounded-l-md"></div>
                <div className="absolute -right-[2px] top-48 w-[3px] h-20 bg-gray-700 rounded-r-md"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;