import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroCollageTransition() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const centerCardRef = useRef(null);
  const leftTopCardRef = useRef(null);
  const leftBottomCardRef = useRef(null);
  const rightTopCardRef = useRef(null);
  const rightBottomCardRef = useRef(null);
  const titleRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
        }
      });

      // Initially, center card is full screen or large, outer cards are pushed out & faded
      tl.fromTo(
        centerCardRef.current,
        { scale: 1.25, borderRadius: '0px' },
        { scale: 1.0, borderRadius: '16px', duration: 1.2, ease: 'power2.inOut' }
      )
      .fromTo(
        [leftTopCardRef.current, leftBottomCardRef.current],
        { x: -120, opacity: 0, scale: 0.9 },
        { x: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 1, ease: 'power2.out' },
        '-=0.9'
      )
      .fromTo(
        [rightTopCardRef.current, rightBottomCardRef.current],
        { x: 120, opacity: 0, scale: 0.9 },
        { x: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 1, ease: 'power2.out' },
        '-=0.9'
      )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 30, letterSpacing: '0.3em' },
        { opacity: 1, y: 0, letterSpacing: '0.15em', duration: 0.8, ease: 'power1.out' },
        '-=0.6'
      )
      .fromTo(
        badgeRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6 },
        '-=0.8'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collage-transition"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#08080a] flex flex-col items-center justify-center overflow-hidden py-16 px-4 sm:px-6"
    >
      {/* Editorial Headline Overlay */}
      <div className="text-center mb-8 max-w-2xl z-20">
        <div
          ref={badgeRef}
          className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-panel-subtle text-[11px] font-mono text-sky-400 uppercase tracking-widest mb-3"
        >
          <span>BAVARIAN MOTOR WORKS</span>
          <span>//</span>
          <span>EST. 1916</span>
        </div>
        <h2
          ref={titleRef}
          className="text-2xl sm:text-4xl font-light tracking-widest uppercase text-white"
        >
          THE ARCHITECTURE OF <span className="font-semibold text-metallic">PERFECTION</span>
        </h2>
      </div>

      {/* Dynamic 5-Panel Cinematic Collage Grid */}
      <div
        ref={containerRef}
        className="relative w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-4 items-center z-10"
      >
        {/* Left Column (2 Panels) */}
        <div className="hidden md:flex md:col-span-3 flex-col gap-4">
          {/* Top Left: Carbon Architecture & Sculptural Detail */}
          <div
            ref={leftTopCardRef}
            className="group relative h-48 rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-sky-400/50 transition-all duration-500 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80"
              alt="BMW Carbon Architecture"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 p-5 flex flex-col justify-between">
              <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center">
                <span className="text-[10px] font-bold text-sky-400">M</span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400">Carbon Architecture</span>
                <h4 className="text-sm font-medium text-white tracking-wide">CFRP Lightweight Cage</h4>
              </div>
            </div>
          </div>

          {/* Bottom Left: Front Grille Closeup */}
          <div
            ref={leftBottomCardRef}
            className="group relative h-64 rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-sky-400/50 transition-all duration-500 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80"
              alt="BMW Front Grille"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-5 flex flex-col justify-end">
              <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400">Laserlight Tech</span>
              <p className="text-xs text-zinc-300">Adaptive Matrix Illumination</p>
            </div>
          </div>
        </div>

        {/* Center Panel (Hero Car Frame) */}
        <div
          ref={centerCardRef}
          className="col-span-1 md:col-span-6 relative h-[360px] sm:h-[460px] rounded-2xl overflow-hidden glass-panel border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.8)] group"
        >
          <img
            src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85"
            alt="BMW Flagship Center View"
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20 p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono tracking-widest text-white uppercase">
                SCULPTURE IN MOTION
              </span>
              <span className="text-xs font-mono text-zinc-400">SERIES 8 & M</span>
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-sky-400">Flagship Gran Coupé</span>
              <h3 className="text-xl sm:text-2xl font-light tracking-wide text-white">
                UNCOMPROMISING LUXURY & AGILITY
              </h3>
            </div>
          </div>
        </div>

        {/* Right Column (2 Panels) */}
        <div className="hidden md:flex md:col-span-3 flex-col gap-4">
          {/* Top Right: Cockpit / Driver Luxury */}
          <div
            ref={rightTopCardRef}
            className="group relative h-64 rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-sky-400/50 transition-all duration-500 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
              alt="BMW Cockpit View"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-5 flex flex-col justify-end">
              <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400">Driver Centric</span>
              <p className="text-xs text-zinc-300">Merino Leather & Curved Display</p>
            </div>
          </div>

          {/* Bottom Right: Dynamic Rear Profile */}
          <div
            ref={rightBottomCardRef}
            className="group relative h-48 rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-sky-400/50 transition-all duration-500 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80"
              alt="BMW Rear Profile"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-5 flex flex-col justify-end">
              <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400">Aero Dynamics</span>
              <p className="text-xs text-zinc-300">Active Diffuser & 3D Optics</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
