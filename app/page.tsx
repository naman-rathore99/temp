"use client";
import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  BookOpen,
  Trophy,
  Shield,
  Zap,
  Globe,
  Users,
  Menu,
  X,
  ChevronRight,
  PlayCircle,
} from "lucide-react";
import { Button } from "./components/ui/button";
import Image from "next/image";
import main from "../public/campus.jpg";
import Link from "next/link";

export default function ProfessionalSchoolPortal() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Fix: Handle Navbar background shift on scroll for better visibility
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white overflow-x-hidden antialiased">
      {/* 1. RE-ENGINEERED NAVBAR */}
      <nav
        className={`fixed top-0 w-full z-[100] transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/95 py-3 shadow-sm border-slate-100"
            : "bg-transparent py-5 border-transparent"
        } backdrop-blur-md`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="text-xl md:text-2xl font-black tracking-tighter text-slate-900 uppercase">
              Convent
              <span className="text-blue-600 font-extrabold">School</span>
            </div>
            <div className="hidden lg:flex gap-8 text-[11px] font-black text-slate-500 uppercase tracking-[0.25em]">
              <a
                href="#academics"
                className="hover:text-blue-600 transition-colors"
              >
                Academics
              </a>
              <a
                href="#campus"
                className="hover:text-blue-600 transition-colors"
              >
                Campus Life
              </a>
              <a
                href="#admissions"
                className="hover:text-blue-600 transition-colors"
              >
                Admissions
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button
                variant="ghost"
                className="hidden sm:flex font-bold hover:text-black text-slate-600 text-xs uppercase tracking-widest"
              >
                Login
              </Button>
            </Link>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-none px-6 md:px-8 h-11 text-xs font-bold uppercase tracking-widest transition-transform active:scale-95">
              Apply 2026
            </Button>
            <button
              className="lg:hidden p-2 text-slate-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Improved Mobile Menu with Animation */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className="p-8 flex flex-col gap-6 font-bold uppercase tracking-widest text-sm">
            <a href="#" onClick={() => setIsMenuOpen(false)}>
              Academics
            </a>
            <a href="#" onClick={() => setIsMenuOpen(false)}>
              Campus Life
            </a>
            <a href="#" onClick={() => setIsMenuOpen(false)}>
              Admissions
            </a>
            <div className="pt-4 border-t border-slate-100">
              <Button className="w-full rounded-none bg-slate-900 h-14">
                Student Portal
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION - FIXED PADDING & SPACING */}
      <section className="relative min-h-[90vh] flex items-center pt-20 lg:pt-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7 text-center lg:text-left pt-12 lg:pt-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-blue-100 bg-blue-50/50 text-[10px] font-bold text-blue-700 uppercase tracking-[0.3em]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Now Enrolling for 2026-27
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-[100px] font-serif font-medium leading-[0.95] text-slate-900 mb-10 tracking-tight">
              Lead the{" "}
              <span className="italic text-blue-600 font-normal">Change</span>.
            </h1>
            <p className="text-lg md:text-2xl text-slate-500 leading-relaxed mb-12 max-w-2xl mx-auto lg:mx-0">
              Where heritage meets innovation. Join Mathura's premier
              institution dedicated to fostering world-class leaders since 1998.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-none h-16 px-12 text-sm font-bold uppercase tracking-widest shadow-xl shadow-blue-600/20"
              >
                Register Student
              </Button>
              <button className="flex items-center justify-center gap-3 font-bold text-slate-900 hover:text-blue-600 transition-colors group">
                <PlayCircle
                  size={48}
                  className="text-blue-600 group-hover:scale-110 transition-transform"
                />
                <span className="uppercase tracking-widest text-xs">
                  Watch Campus Tour
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-[400px] md:h-[550px] w-full rounded-none overflow-hidden shadow-[40px_40px_0px_0px_rgba(37,99,235,0.1)]">
            <Image
              src={main}
              alt="School Campus"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-slate-900/10" />
          </div>
        </div>
      </section>

      {/* 3. REFINED STATS - BETTER CONTRAST */}
      <section className="bg-white py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-y-16 lg:gap-8">
          {[
            { label: "Placement Score", val: "100%", sub: "Higher Education" },
            {
              label: "Digital Resources",
              val: "6.2k",
              sub: "Library Archives",
            },
            { label: "Active Clubs", val: "22+", sub: "Sports & Arts" },
            { label: "Global Reach", val: "12", sub: "Country Alumni" },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-5xl md:text-6xl font-serif text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {stat.val}
              </div>
              <div className="text-[11px] text-slate-400 uppercase tracking-[0.3em] font-black mb-1">
                {stat.label}
              </div>
              <div className="text-[9px] text-blue-600 font-bold uppercase tracking-widest">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. VALUE PROPOSITION - BOLD CARD DESIGN */}
      <section id="academics" className="py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Beyond the Standard Curriculum.
            </h2>
            <div className="w-16 h-1 bg-blue-600 mb-8" />
            <p className="text-slate-500 mb-8 leading-relaxed">
              We don't just teach subjects; we cultivate mindsets. Our approach
              integrates psychological wellbeing with technical proficiency.
            </p>
            <Button
              variant="outline"
              className="rounded-none border-slate-900 text-black hover:text-white border-2 font-bold px-8 py-6"
            >
              View Department Details
            </Button>
          </div>
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-8">
            {[
              {
                title: "Smart Integration",
                icon: <Zap />,
                body: "Digital displays and interactive software in every classroom.",
              },
              {
                title: "Athletic Rigor",
                icon: <Trophy />,
                body: "National-standard skating court and cricket academy.",
              },
              {
                title: "Global Values",
                icon: <Globe />,
                body: "Ethics-driven education focused on community impact.",
              },
              {
                title: "Student Safety",
                icon: <Shield />,
                body: "Full campus surveillance and GPS-enabled transport.",
              },
            ].map((box, i) => (
              <div
                key={i}
                className="p-10 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-2xl hover:shadow-blue-600/5 transition-all duration-500"
              >
                <div className="text-blue-600 mb-8">{box.icon}</div>
                <h4 className="text-xl font-bold mb-4 uppercase tracking-tight italic">
                  {box.title}
                </h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {box.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
