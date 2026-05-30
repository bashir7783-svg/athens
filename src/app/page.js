"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Auto reply simulation
    setSubmitted(true);

    // reset form
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-blue-100 to-purple-200 dark:from-black dark:via-zinc-900 dark:to-black text-black dark:text-white font-sans">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 
        bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white shadow-xl">
        
        <div className="text-2xl font-bold">
          ✨ My Executive Portfolio
        </div>

        <div className="flex gap-6 text-sm font-medium">
          {["Home","About","Education","Skills","Projects","Contact"].map((item)=>(
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:underline hover:scale-110 transition">
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <main id="home" className="flex flex-col items-center justify-center text-center py-20 px-6">

        <div className="p-3 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 shadow-2xl">
          <Image
            src="/IMG_1867.jpg"
            alt="Profile"
            width={170}
            height={170}
            className="rounded-full border-4 border-white object-cover"
            priority
          />
        </div>

        <h1 className="text-5xl font-extrabold mt-6 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-transparent bg-clip-text">
          Executive IT Professional
        </h1>

        <p className="mt-4 max-w-2xl text-zinc-700 dark:text-zinc-300">
          Cyber Security • Cloud Computing • Web Development • DevOps • Network Engineering
        </p>
      </main>

      {/* ABOUT */}
      <section id="about" className="px-8 py-16">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-white via-blue-50 to-purple-100 
          dark:from-zinc-900 dark:to-zinc-800 p-8 rounded-3xl shadow-2xl">
          <h2 className="text-3xl font-bold text-purple-600 mb-4">About Me</h2>
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
            I am a modern IT professional skilled in cybersecurity, cloud systems,
            full-stack development, and scalable architecture. I build elegant, secure,
            and high-performance web applications using Next.js and modern technologies.
          </p>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-pink-600 mb-10">Education</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

          {[
            {
              title: "M.A in English Literature",
              desc: "Software Engineering • AI • Cloud Systems",
              year: "2000 - 2001"
            },
            {
              title: "LLB",
              desc: "Programming • ICT • Dbase Programming",
              year: "2008- 2009"
            }
          ].map((e,i)=>(
            <div key={i}
              className="p-6 rounded-2xl bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 
              dark:from-zinc-900 dark:to-zinc-800 shadow-xl hover:scale-105 transition">
              
              <h3 className="text-xl font-semibold text-purple-700">{e.title}</h3>
              <p className="text-sm text-zinc-500">{e.year}</p>
              <p className="mt-2 text-zinc-600 dark:text-zinc-300">{e.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-8 py-16 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 dark:from-zinc-900 dark:to-black">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">Technical Skills</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {[
            "Next.js / React",
            "Tailwind CSS Design",
            "JavaScript / TypeScript",
            "Node.js APIs",
            "Git & GitHub",
            "Responsive UI",
            "Cyber Security",
            "Cloud Computing",
            "Linux Server",
            "DevOps Basics",
            "Hosting & Deployment",
            "Network Security"
          ].map((skill,i)=>(
            <div key={i}
              className="p-5 rounded-xl bg-white dark:bg-zinc-800 shadow-lg 
              hover:bg-gradient-to-r hover:from-pink-100 hover:to-blue-100 transition text-center">
              {skill}
            </div>
          ))}

        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-purple-600 mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {[
            "Cyber Security Dashboard",
            "Cloud Hosting Panel",
            "Resort/Hotel Management System",
            "AI Portfolio Website",
            "E-Commerce Platform",
            "Coffee Shop Website"
          ].map((p,i)=>(
            <div key={i}
              className="p-6 rounded-2xl bg-gradient-to-br from-white via-pink-50 to-blue-50 
              dark:from-zinc-900 dark:to-zinc-800 shadow-xl hover:shadow-2xl hover:scale-105 transition">
              <h3 className="font-semibold text-lg text-purple-700">{p}</h3>
              <p className="text-sm text-zinc-500 mt-2">
                Modern scalable Next.js project with cloud integration.
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">Contact Me</h2>

        <form onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-4 bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-xl">

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border"
            placeholder="Your Name"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border"
            placeholder="Your Email"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border"
            rows={5}
            placeholder="Your Message"
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-3 rounded-full hover:scale-105 transition">
            Send Message
          </button>

          {submitted && (
            <p className="text-green-600 font-semibold text-center mt-3">
              ✅ Thank you for your query
            </p>
          )}
        </form>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-sm text-zinc-500 border-t dark:border-zinc-800">
        © 2026 Executive IT Portfolio | Built with Next.js & Tailwind CSS
      </footer>

    </div>
  );
}