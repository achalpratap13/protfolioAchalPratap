// Achal-Portfolio-React-Tailwind.jsx
// Updated: removed framer-motion, added dark-mode, responsive improvements,
// pure-CSS 3D floating photo, project detail modal, and Project GitHub links
// Place this file at: src/components/Portfolio.jsx
// Put your profile photo at: public/profile-photo.jpg
// Put your resume at: public/ACHAL-PRATAP.pdf

import React, { useState } from "react";

const projects = [
  {
    id: 1,
    title: "eCommerce Shopping Cart",
    desc: "Secure login UI with localStorage-based auth and responsive forms.",
    tech: ["React","localStorage","Validation"],
    image: "/Screenshot 2025-11-29 144803.png",
    link: "https://github.com/achalpratap13/shoppingCard"
  },
  {
    id: 3,
    title: "Password Generator",
    desc: "Customizable password generator with interactive options.",
    tech: ["HTML","CSS","JS"],
    image: "/Screenshot 2025-11-29 145531.png",
    link: "https://github.com/achalpratap13/passwordmaker"
  },
  {
    id: 4,
    title: "Workflow Editor WebApp",
    desc: "Drag-and-drop workflow editor built with React + Redux.",
    tech: ["React","Redux","Drag&Drop"],
    image: "/Screenshot 2025-11-29 145238.png",
    link: "https://github.com/achalpratap13/workflow-editor-app"
  }
];

function ProjectCard({ p, onOpen }) {
  return (
    <div className="group">
      <a onClick={() => onOpen(p)} className="block cursor-pointer">
        <div className="bg-white dark:bg-slate-800/60 rounded-2xl shadow-lg overflow-hidden transform transition duration-500 group-hover:-translate-y-2 will-change-transform">
          <div className="relative h-44">
            <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
            <div className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded">{p.tech.join(' • ')}</div>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-lg text-slate-900 dark:text-white">{p.title}</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{p.desc}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">Project #{p.id}</span>
              <button onClick={(e) => { e.stopPropagation(); window.open(p.link, '_blank'); }} className="text-xs px-3 py-1 rounded-full border">GitHub</button>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [openProject, setOpenProject] = useState(null);

  return (
    <div className={"min-h-screen p-6 sm:p-12 " + (dark ? 'dark' : '')}>
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold">Achal Pratap</h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Front-end Developer — React, Tailwind, UI/UX</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setDark(!dark)} className="px-3 py-1 rounded-lg border">{dark ? 'Light' : 'Dark'}</button>
            <a href="/ACHAL-PRATAP.pdf" download className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium">Hire Me — Resume</a>
          </div>
        </header>

        {/* HERO */}
        <section className="mb-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2">
            <div className="rounded-3xl p-8 bg-white dark:bg-slate-900 shadow-xl transform transition-all hover:-translate-y-2">
              <h2 className="text-2xl font-bold">Hi — I'm Achal.</h2>
              <p className="mt-3 text-gray-700 dark:text-gray-300">I build responsive React apps with Tailwind and add subtle 3D touches to make interfaces feel tactile. Scroll to see projects and download my resume.</p>
              <div className="mt-6 flex gap-3">
                <a className="px-4 py-2 rounded-xl border font-medium" href="#projects">See projects</a>
                <a className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium" href="/ACHAL-PRATAP.pdf" download>Hire Me — Resume</a>
              </div>
            </div>
          </div>

          {/* 3D Floating Photo Box */}
          <div className="flex justify-center items-center">
            <div className="relative w-64 h-64">
              <div className="floating-card w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                <img src="/profile-photo.jpg.jpeg" alt="Achal" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -right-6 -bottom-6 w-40 h-24 rounded-2xl glass-card hidden lg:block" />
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-16">
          <h3 className="text-xl font-semibold mb-6">Projects</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(p => <ProjectCard key={p.id} p={p} onOpen={(proj) => setOpenProject(proj)} />)}
          </div>
        </section>

        {/* About + Contact */}
        <section id="about" className="mb-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow">
            <h4 className="font-semibold">About me</h4>
            <p className="mt-3 text-gray-700 dark:text-gray-300">Front-End Developer with hands-on experience building responsive, user-friendly web apps using React.js and Tailwind CSS. I focus on clean code, accessible UI, and performance.</p>
            <ul className="mt-4 text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <li>React, Tailwind, JavaScript</li>
              <li>Responsive & accessible UI</li>
              <li>Version control with Git/GitHub</li>
            </ul>
          </div>

          <div id="contact" className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow">
            <h4 className="font-semibold">Contact</h4>
            <p className="mt-3 text-gray-700 dark:text-gray-300">Email: <span className="font-medium">Pratapachal7@gmail.com</span></p>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">Phone: <span className="font-medium">6398529283</span></p>
            <div className="mt-4">
              <a href="mailto:Pratapachal7@gmail.com" className="inline-block px-4 py-2 rounded-xl border">Email me</a>
            </div>
          </div>
        </section>

        <footer className="text-center text-sm text-gray-500 dark:text-gray-400 py-8">© {new Date().getFullYear()} Achal Pratap — Built with React & Tailwind</footer>

        {/* Project modal */}
        {openProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setOpenProject(null)}>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl max-w-3xl w-full p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-xl font-bold">{openProject.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{openProject.desc}</p>
                  <div className="mt-4 flex gap-2">
                    {openProject.tech.map(t => <span key={t} className="text-xs px-2 py-1 border rounded">{t}</span>)}
                  </div>
                </div>
                <div className="text-right">
                  <button onClick={() => window.open(openProject.link, '_blank')} className="px-3 py-2 rounded-lg bg-indigo-600 text-white">Open GitHub</button>
                </div>
              </div>
              <div className="mt-4">
                <img src={openProject.image} alt={openProject.title} className="w-full h-48 object-cover rounded-md" />
              </div>
              <div className="mt-4 text-right">
                <button onClick={() => setOpenProject(null)} className="px-3 py-2 rounded-lg border">Close</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Extra styles used for 3D floating & glass effect (Tailwind utilities + a few inline styles via a small style tag) */}
      <style>{`
        .floating-card{ transform-style: preserve-3d; transition: transform 400ms ease; perspective: 1000px; }
        .floating-card:hover{ transform: translateY(-12px) rotateX(-6deg) rotateY(6deg) scale(1.03); }
        .glass-card{ background: linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.05)); backdrop-filter: blur(6px); box-shadow: 0 10px 30px rgba(2,6,23,0.08); }
        .dark .glass-card{ background: linear-gradient(135deg, rgba(17,24,39,0.55), rgba(17,24,39,0.35)); }
      `}</style>
    </div>
  );
}
