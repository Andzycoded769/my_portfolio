'use client';
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Head from 'next/head';

export default function Home() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  // Scroll progress state
  const [scroll, setScroll] = useState(0);
  // Back to top button state
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      setScroll(docHeight > 0 ? scrolled / docHeight : 0);
      setShowTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Head>
        <title>Andrew</title>
        <meta name="description" content="Andrew Alfred - Full-Stack Web Developer Portfolio. Projects, skills, contact, and more." />
        <meta property="og:title" content="Andrew" />
        <meta property="og:description" content="Full-Stack Web Developer Portfolio. Projects, skills, contact, and more." />
        <meta property="og:image" content="/images/logo.webp" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <div className="fixed top-0 left-0 w-full h-1 z-50 pointer-events-none">
        <div style={{ width: `${scroll * 100}%` }} className="h-full bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 transition-all duration-200" />
      </div>
      <Navbar />
      <main className="bg-black text-white min-h-screen">
        {/* HERO SECTION */}
        <section
          className="flex flex-col items-center justify-center min-h-screen text-center px-6 pt-24 relative overflow-hidden scroll-mt-24"
          style={{
            backgroundImage: "url('/images/bg-img.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="absolute inset-0 bg-black/60 z-0" />
          <div className="relative z-10 w-full flex flex-col items-center animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg">
              Hi, I'm Andrew <span className="inline-block animate-waving-hand" style={{ transformOrigin: '70% 70%' }}>👋</span>
            </h1>
            <h2 className="text-xl md:text-2xl text-blue-300 mb-6 font-semibold animate-slide-in">Full-Stack Web Developer & Problem Solver</h2>
            <p className="text-gray-400 max-w-xl mb-8 animate-fade-in-delay">
              I’m passionate about building <span className="text-blue-400 font-semibold">beautiful</span> and <span className="text-purple-400 font-semibold">high-performance</span> web applications that make a difference. Whether it’s a startup MVP or a large-scale platform, I love turning ideas into reality with code. <br className="hidden md:block" />
              <span className="text-white font-medium">Let’s create something amazing together!</span>
            </p>
            <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold hover:opacity-80 transition shadow-lg animate-bounce hover:scale-105 focus:scale-105 focus:outline-none">
              🚀 View My Projects
            </a>
          </div>
          {/* Parallax floating shapes */}
          <div className="absolute left-10 top-10 w-24 h-24 bg-blue-400/30 rounded-full blur-2xl animate-float-slow z-0" />
          <div className="absolute right-10 bottom-10 w-32 h-32 bg-pink-400/20 rounded-full blur-2xl animate-float-slower z-0" />
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="flex flex-col items-center justify-center min-h-screen px-6 border-t border-white/10 bg-black/90 relative overflow-hidden scroll-mt-24"
          style={{
            backgroundImage: "url('/images/bg-img-1.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="absolute inset-0 bg-black/70 z-0" />
          <div className="max-w-3xl text-center space-y-6 relative z-10 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-300">About Me</h2>
            <p className="text-gray-400 leading-relaxed">
              With a strong background in <span className="text-blue-400 font-semibold">JavaScript</span> and the <span className="text-purple-400 font-semibold">MERN stack</span>, I specialize in building scalable, maintainable, and user-centric web solutions. I thrive on challenges and enjoy collaborating with creative teams to deliver impactful products.<br /><br />
              <span className="text-white font-medium">When I’m not coding, you’ll find me exploring new tech, contributing to open source, or sharing knowledge with the dev community.</span>
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-white/5 p-4 rounded-lg font-semibold text-blue-300 hover:bg-blue-400/20 transition animate-slide-in">React</div>
              <div className="bg-white/5 p-4 rounded-lg font-semibold text-blue-300 hover:bg-blue-400/20 transition animate-slide-in">Next.js</div>
              <div className="bg-white/5 p-4 rounded-lg font-semibold text-blue-300 hover:bg-blue-400/20 transition animate-slide-in">Node.js</div>
              <div className="bg-white/5 p-4 rounded-lg font-semibold text-blue-300 hover:bg-blue-400/20 transition animate-slide-in">MongoDB</div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="flex flex-col items-center justify-center min-h-screen px-6 border-t border-white/10 bg-black relative overflow-hidden scroll-mt-24"
          style={{
            backgroundImage: "url('/images/bg-img-1.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="absolute inset-0 bg-black/70 z-0" />
          <div className="max-w-5xl w-full text-center space-y-10 relative z-10 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-300">Projects</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Here are some of the projects I’ve worked on recently. Each one challenged me to learn, adapt, and deliver real value. <span className="text-white font-medium">Click on any project to see more details or the live demo!</span>
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Project Card 1 */}
              <div className="bg-white/5 rounded-xl p-6 flex flex-col items-start shadow-lg hover:scale-105 transition-transform group animate-slide-in">
                <h3 className="text-xl font-semibold mb-2 text-blue-400 group-hover:text-purple-400 transition">Portfolio Website</h3>
                <p className="text-gray-400 mb-4">A modern, responsive portfolio built with Next.js, React, and Tailwind CSS to showcase my work, skills, and personality. Features smooth animations, dark mode, and a contact form.</p>
                <a href="#" className="text-blue-400 hover:underline font-medium group-hover:text-purple-400 transition">View Project</a>
              </div>
              {/* Project Card 2 */}
              <div className="bg-white/5 rounded-xl p-6 flex flex-col items-start shadow-lg hover:scale-105 transition-transform group animate-slide-in">
                <h3 className="text-xl font-semibold mb-2 text-blue-400 group-hover:text-purple-400 transition">E-commerce Platform</h3>
                <p className="text-gray-400 mb-4">A full-featured e-commerce web app with product listings, cart, and secure checkout, built using the MERN stack. Includes admin dashboard, order management, and payment integration.</p>
                <a href="#" className="text-blue-400 hover:underline font-medium group-hover:text-purple-400 transition">View Project</a>
              </div>
              {/* Project Card 3 */}
              <div className="bg-white/5 rounded-xl p-6 flex flex-col items-start shadow-lg hover:scale-105 transition-transform group animate-slide-in">
                <h3 className="text-xl font-semibold mb-2 text-blue-400 group-hover:text-purple-400 transition">Blog Platform</h3>
                <p className="text-gray-400 mb-4">A fast and SEO-friendly blog platform with markdown support, built with Next.js and MongoDB. Features user authentication, comments, and a rich text editor for content creation.</p>
                <a href="#" className="text-blue-400 hover:underline font-medium group-hover:text-purple-400 transition">View Project</a>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section id="testimonials" className="flex flex-col items-center justify-center min-h-[60vh] px-6 border-t border-white/10 bg-black/80 relative overflow-hidden scroll-mt-24">
          <div className="absolute inset-0 bg-black/60 z-0" />
          <div className="max-w-2xl w-full text-center space-y-8 relative z-10 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-300">Testimonials</h2>
            <div className="carousel flex items-center justify-center gap-6 mt-8">
              {/* Example testimonial cards, can be replaced with dynamic data */}
              <div className="bg-white/10 rounded-xl p-6 shadow-lg animate-slide-in">
                <p className="text-gray-300 italic mb-4">“Andrew is a fantastic developer who brings creativity and reliability to every project.”</p>
                <span className="block text-blue-400 font-semibold">— Jane Doe, Product Manager</span>
              </div>
              <div className="bg-white/10 rounded-xl p-6 shadow-lg animate-slide-in">
                <p className="text-gray-300 italic mb-4">“His attention to detail and passion for code are unmatched. Highly recommended!”</p>
                <span className="block text-blue-400 font-semibold">— John Smith, Tech Lead</span>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="flex flex-col items-center justify-center min-h-screen px-6 border-t border-white/10 bg-black/90 relative overflow-hidden scroll-mt-24"
          style={{
            backgroundImage: "url('/images/bg-img-1.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="absolute inset-0 bg-black/70 z-0" />
          <div className="max-w-xl w-full text-center space-y-8 relative z-10 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-300">Contact</h2>
            <p className="text-gray-400 mb-6">
              Ready to start a project, collaborate, or just want to connect? <span className="text-white font-medium">I’d love to hear from you!</span> Fill out the form below or reach out via social links above, and I’ll get back to you as soon as possible.
            </p>
            <form className="space-y-6 text-left animate-slide-in" onSubmit={e => {e.preventDefault(); setShowSuccess(true);}}>
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">Name</label>
                <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">Email</label>
                <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
                <textarea id="message" name="message" rows={5} required className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"></textarea>
              </div>
              <button type="submit" className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition animate-pulse">Send Message</button>
            </form>
            {showSuccess && (
              <div className="mt-4 text-green-400 font-semibold animate-fade-in">Thank you! Your message has been sent. 🎉</div>
            )}
            <div className="flex justify-center gap-4 mt-8">
              <button className="bg-white/10 p-2 rounded-full hover:bg-blue-400/20 transition" aria-label="Toggle theme" onClick={toggleTheme}>
              </button>
            </div>
          </div>
        </section>
        {/* Back to Top Button */}
        {showTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-all focus:outline-none"
            aria-label="Back to top"
          >
            ↑
          </button>
        )}
        {/* Download Resume Button */}
        <a
          href="/resume.pdf"
          download
          className="fixed bottom-8 left-8 z-50 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 py-3 rounded-full shadow-lg hover:scale-110 transition-all font-semibold"
        >
          Download Resume
        </a>
      </main>
    </>
  );
}