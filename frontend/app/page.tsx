"use client";
import { useEffect, useState } from "react";

type Project = {
  title: string;
  description: string;
  tech: string;
};

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  return (
    <main className="p-10 font-sans">
      {/* HERO */}
      <h1 className="text-4xl font-bold">Hi, I’m Shravyashree 👋</h1>
      <p className="mt-4 text-lg">
        Software Developer Intern | Web & AI Enthusiast
      </p>

      {/* ABOUT */}
      <h2 className="text-2xl mt-10 font-semibold">About Me</h2>
      <p className="mt-2">
        I am a 2023 graduate passionate about web development and AI. I enjoy
        building applications using React, Next.js, and Node.js.
      </p>

      {/* PROJECTS */}
      <h2 className="text-2xl mt-10 font-semibold">Projects</h2>

      {projects.length === 0 && (
        <p className="mt-2 text-gray-500">
          Projects will load from backend...
        </p>
      )}

      {projects.map((p, i) => (
        <div key={i} className="mt-4 border p-4 rounded">
          <h3 className="font-bold">{p.title}</h3>
          <p>{p.description}</p>
          <small className="text-gray-500">{p.tech}</small>
        </div>
      ))}

      {/* SKILLS */}
      <h2 className="text-2xl mt-10 font-semibold">Skills</h2>
      <p className="mt-2">
        HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Node.js, Express,
        Python, SQL, GitHub, AI Basics
      </p>

      {/* VIDEO */}
      <h2 className="text-2xl mt-10 font-semibold">
        Why Should You Hire Me?
      </h2>
      <iframe
        className="w-full h-64 mt-4 border rounded"
        src="https://www.youtube.com/embed/ov9MdDPSklk"
      ></iframe>

      {/* CHATBOT PLACEHOLDER */}
      <div className="fixed bottom-5 left-5 bg-black text-white px-4 py-2 rounded cursor-pointer">
        Chat with me 🤖
      </div>
    </main>
  );
}
