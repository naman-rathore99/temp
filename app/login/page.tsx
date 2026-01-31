import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex bg-white">
      {/* LEFT: FORM SIDE */}
      <div className="w-full lg:w-[45%] flex flex-col p-8 md:p-16 lg:p-24 justify-center">
        <Link
          href="/"
          className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition mb-12 text-sm font-bold uppercase tracking-widest"
        >
          <ArrowLeft size={16} /> Back to Site
        </Link>

        <div className="max-w-sm w-full mx-auto lg:mx-0">
          <h1 className="text-4xl font-serif text-slate-900 mb-2">
            Portal Access
          </h1>
          <p className="text-slate-500 mb-10">
            Enter your official credentials to proceed.
          </p>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Admission ID
              </label>
              <input
                type="text"
                className="w-full border-b-2 border-slate-100 py-3 focus:border-blue-600 outline-none transition-colors text-slate-900"
                placeholder="Ex: 2026-GC-001"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Password
              </label>
              <input
                type="password"
                className="w-full border-b-2 border-slate-100 py-3 focus:border-blue-600 outline-none transition-colors text-slate-900"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <label className="flex items-center gap-2 text-xs text-slate-500 cursor-pointer">
                <input
                  type="checkbox"
                  className="rounded-none border-slate-300"
                />{" "}
                Remember me
              </label>
              <a
                href="#"
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                Forgot?
              </a>
            </div>

            <Button className="w-full h-14 bg-slate-900 hover:bg-slate-800 text-white rounded-none uppercase tracking-widest font-bold">
              Secure Login
            </Button>
          </form>

          <p className="mt-12 text-center lg:text-left text-xs text-slate-400 leading-relaxed">
            Trouble logging in? Please contact the Administrative Office at{" "}
            <br />
            <span className="text-slate-900 font-bold">
              admin@conventschool.com
            </span>
          </p>
        </div>
      </div>

      {/* RIGHT: VISUAL SIDE */}
      <div className="hidden lg:block lg:w-[55%] bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/campus.jpg')] bg-cover bg-center opacity-40 grayscale hover:grayscale-0 transition-all duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-slate-900/90" />

        <div className="absolute bottom-24 left-24 right-24 text-white">
          <blockquote className="text-4xl font-serif italic leading-snug mb-8">
            "The function of education is to teach one to think intensively and
            to think critically."
          </blockquote>
          <div className="w-16 h-1 bg-blue-500 mb-4" />
          <p className="text-sm font-bold uppercase tracking-widest">
            Academic Excellence since 1998
          </p>
        </div>
      </div>
    </div>
  );
}
