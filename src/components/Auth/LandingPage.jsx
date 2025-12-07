import React, { useState, useEffect, useRef } from 'react';

const LandingPage = ({ onSignIn, isLoading }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full bg-gradient-to-br from-gray-900 via-violet-900/40 to-purple-900/40"
      style={{ 
        minHeight: '100vh',
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover'
      }}
    >
      {/* Fixed background layer - covers entire scrollable area */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #111827 0%, #4c1d95 30%, #6b21a8 60%, #111827 100%)',
          willChange: 'transform',
          contain: 'layout style paint'
        }}
      >
        {/* Animated gradient orbs with parallax */}
        <div 
          className="absolute w-[800px] h-[800px] bg-violet-600/40 rounded-full blur-3xl transition-all duration-1000 ease-out" 
          style={{ 
            top: `${20 + mousePosition.y * 0.1 + scrollY * 0.05}%`,
            left: `${15 + mousePosition.x * 0.1}%`,
            willChange: 'opacity, transform',
            animation: 'pulse 8s ease-in-out infinite'
          }} 
        />
        <div 
          className="absolute w-[700px] h-[700px] bg-purple-600/40 rounded-full blur-3xl transition-all duration-1000 ease-out" 
          style={{ 
            bottom: `${25 + (100 - mousePosition.y) * 0.1 - scrollY * 0.05}%`,
            right: `${20 + (100 - mousePosition.x) * 0.1}%`,
            willChange: 'opacity, transform',
            animation: 'pulse 10s ease-in-out infinite',
            animationDelay: '2s'
          }} 
        />
        <div 
          className="absolute w-[600px] h-[600px] bg-pink-600/40 rounded-full blur-3xl transition-all duration-1000 ease-out" 
          style={{ 
            top: `${50 + mousePosition.y * 0.15 + scrollY * 0.03}%`,
            left: `${50 + mousePosition.x * 0.15}%`,
            transform: 'translate(-50%, -50%)',
            willChange: 'opacity, transform',
            animation: 'pulse 9s ease-in-out infinite',
            animationDelay: '1s'
          }} 
        />
        
        {/* Animated grid pattern with parallax */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 92, 246, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            transform: `translate(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05 + scrollY * 0.1}px)`,
            transition: 'transform 0.3s ease-out',
            willChange: 'transform'
          }}
        />

        {/* Animated scan lines effect */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139, 92, 246, 0.1) 2px, rgba(139, 92, 246, 0.1) 4px)',
            animation: 'scanLines 8s linear infinite',
            willChange: 'transform'
          }}
        />
      </div>
      
      {/* Floating interactive elements */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Floating geometric shapes */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`shape-${i}`}
            className="absolute rounded-lg backdrop-blur-sm border border-violet-500/30 shadow-xl"
            style={{
              width: `${60 + Math.random() * 80}px`,
              height: `${60 + Math.random() * 80}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: `linear-gradient(135deg, rgba(${139 + i * 20}, 92, 246, 0.2), rgba(${168 + i * 10}, 85, 247, 0.2))`,
              animation: `float ${6 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              transform: `rotate(${Math.random() * 360}deg)`,
              willChange: 'transform',
              contain: 'layout style paint'
            }}
          />
        ))}
        
        {/* Animated particles with trail effect */}
        {[...Array(30)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(139, 92, 246, ${0.6 + Math.random() * 0.4}), transparent)`,
              boxShadow: `0 0 ${10 + Math.random() * 10}px rgba(139, 92, 246, 0.8)`,
              animation: `particleFloat ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              willChange: 'opacity, transform'
            }}
          />
        ))}
      </div>
      
      {/* Main content */}
      <div className="relative z-10">
        {/* Enhanced Header with glassmorphism */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-gray-900/30 border-b border-violet-500/20 shadow-lg">
          <div className="flex items-center justify-between max-w-7xl mx-auto px-6 md:px-8 py-6">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-violet-500/50 via-purple-500/50 to-pink-500/50 backdrop-blur-xl rounded-2xl flex items-center justify-center border-2 border-violet-400/50 shadow-2xl glow-violet transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <span className="text-3xl">📌</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-gray-900 shadow-lg animate-pulse" />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-400/0 to-purple-400/0 group-hover:from-violet-400/30 group-hover:to-purple-400/30 transition-all duration-300 blur-xl" />
              </div>
              <div>
                <span className="font-black text-3xl md:text-4xl bg-gradient-to-r from-white via-violet-200 to-purple-200 bg-clip-text text-transparent group-hover:from-violet-300 group-hover:via-pink-300 group-hover:to-purple-300 transition-all duration-300">
                  StickyBoard
                </span>
                <p className="text-xs text-violet-300/80 mt-0.5">Your Digital Workspace</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-violet-500/20 backdrop-blur-xl rounded-full border border-violet-400/30 shadow-lg">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" />
              <span className="text-sm text-white/90 font-medium">All systems operational</span>
            </div>
          </div>
        </header>
        
        {/* Hero Section with scroll animations */}
        <main className="flex items-center justify-center px-6 py-20 md:py-32 min-h-screen">
          <div className="max-w-6xl mx-auto text-center">
            {/* Animated badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-violet-500/20 backdrop-blur-xl rounded-full border border-violet-400/30 shadow-lg animate-fadeIn">
              <span className="text-violet-300 text-sm font-medium">✨ Next-Gen Workspace</span>
            </div>

            {/* Main Heading with typewriter effect */}
            <div className="mb-8 animate-fadeInUp">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 leading-tight tracking-tight">
                Organize Your
                <br />
                <span className="relative inline-block">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 animate-gradient-shift">
                    Ideas Beautifully
                  </span>
                  <div className="absolute -bottom-3 left-0 right-0 h-1.5 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 rounded-full opacity-60 animate-pulse" />
                  <div className="absolute -bottom-3 left-0 right-0 h-1.5 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 rounded-full opacity-30 blur-sm" />
                </span>
              </h1>
              <p className="text-2xl md:text-3xl text-white/90 mb-4 max-w-3xl mx-auto font-light leading-relaxed">
                Create virtual sticky note boards for all your projects
              </p>
              <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
                Drag, drop, and organize your thoughts with style. Built for creators, thinkers, and dreamers.
              </p>
            </div>
            
            {/* Enhanced CTA Button with 3D effect */}
            <div className="mb-20 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <button
                onClick={onSignIn}
                disabled={isLoading}
                className="group relative inline-flex items-center gap-4 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white px-14 py-7 rounded-2xl font-bold text-lg md:text-xl hover:from-violet-500 hover:via-purple-500 hover:to-pink-500 transition-all duration-500 shadow-2xl shadow-violet-500/50 hover:shadow-3xl hover:shadow-violet-500/70 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-violet-400/30 overflow-hidden transform-gpu"
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                {/* 3D depth effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-violet-700 via-purple-700 to-pink-700 rounded-2xl transform translate-z-[-10px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300 -z-10" />
                
                {isLoading ? (
                  <>
                    <div className="w-7 h-7 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-7 h-7 transition-transform group-hover:scale-110 group-hover:rotate-12 duration-300" viewBox="0 0 24 24">
                      <path fill="#FFFFFF" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#FFFFFF" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FFFFFF" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#FFFFFF" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span className="relative z-10">Sign in with Google</span>
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-2 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>
              
              <p className="text-sm text-white/60 mt-6 flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Free forever • No credit card required • Instant access
              </p>
            </div>
            
            {/* Enhanced Features Grid with scroll reveal */}
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-32 mb-20">
              {[
                { 
                  icon: '📝', 
                  title: 'Multiple Projects', 
                  desc: 'Create up to 6 free project boards. Organize everything in one place.',
                  gradient: 'from-yellow-500/30 to-orange-500/30',
                  border: 'border-yellow-500/40',
                  glow: 'shadow-yellow-500/20'
                },
                { 
                  icon: '🎨', 
                  title: 'Colorful Notes', 
                  desc: 'Choose from beautiful color palettes. Make your boards visually stunning.',
                  gradient: 'from-pink-500/30 to-rose-500/30',
                  border: 'border-pink-500/40',
                  glow: 'shadow-pink-500/20'
                },
                { 
                  icon: '💾', 
                  title: 'Auto-Save', 
                  desc: 'Your notes are automatically saved to the cloud. Never lose your ideas.',
                  gradient: 'from-purple-500/30 to-violet-500/30',
                  border: 'border-purple-500/40',
                  glow: 'shadow-purple-500/20'
                },
              ].map((feature, i) => (
                <div 
                  key={i} 
                  className={`group relative rounded-3xl p-8 text-left hover:scale-105 transition-all duration-500 border-2 ${feature.border} hover:shadow-2xl ${feature.glow} backdrop-blur-xl bg-gray-900/50 transform-gpu`}
                  style={{ 
                    animationDelay: `${i * 0.15}s`,
                    background: `linear-gradient(135deg, rgba(17, 24, 39, 0.8) 0%, ${feature.gradient.split(' ')[1]} 100%)`,
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* 3D hover effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Glow effect on hover */}
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-50 blur-2xl transition-opacity duration-500 -z-10`} />
                  
                  <div className="relative z-10">
                    <span className="text-6xl mb-4 block transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                      {feature.icon}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-300 group-hover:to-pink-300 transition-all duration-500">
                      {feature.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed text-lg">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Features with hover effects */}
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-32">
              {[
                { icon: '⚡', text: 'Lightning Fast', color: 'yellow' },
                { icon: '🔒', text: 'Secure', color: 'green' },
                { icon: '📱', text: 'Responsive', color: 'blue' },
                { icon: '🌙', text: 'Dark Mode', color: 'purple' },
              ].map((item, i) => (
                <div 
                  key={i}
                  className="group flex flex-col items-center gap-3 p-6 bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:bg-gray-800/70 hover:border-violet-500/50 hover:scale-110 transition-all duration-300 cursor-pointer"
                >
                  <span className="text-4xl transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">{item.icon}</span>
                  <span className="text-sm text-white/80 font-medium group-hover:text-white transition-colors">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
        
        {/* Enhanced Footer */}
        <footer className="relative z-10 py-12 px-6 md:px-8 text-center border-t border-violet-500/20 bg-gray-900/30 backdrop-blur-xl">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-6 text-white/70 text-sm mb-4">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" />
                Free tier: 6 projects
              </span>
              <span className="text-violet-400">•</span>
              <span>Unlimited notes per project</span>
              <span className="text-violet-400">•</span>
              <span>Cloud sync included</span>
            </div>
            <p className="text-white/50 text-xs">
              Built with ❤️ for creative minds • Powered by Firebase
            </p>
          </div>
        </footer>
      </div>

    </div>
  );
};

export default LandingPage;
