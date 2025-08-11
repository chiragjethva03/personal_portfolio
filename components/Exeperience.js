"use client";
import { FaCircle } from "react-icons/fa";

export default function ExperienceSection() {
  const experiences = [
    {
      company: "KnC FutureTech",
      role: "Founder & CTO",
      date: "1 July 2024 – Present",
      points: [
        "Launched KnC Future Tech, a self-initiated freelance startup offering IT services such as web development, mobile app development, and custom software solutions.",
        "Built the entire company website — from UI/UX design to full-stack development — solely using Next.js.",
        "Gained hands-on experience in production-level deployment and CI/CD workflows.",
        "Led multiple client projects, ensuring on-time delivery and high-quality standards.",
        "Introduced agile-based workflows for efficient project management.",
      ],
    },
    {
      company: "Toshal InfoTech",
      role: "Backend Developer – Node.js",
      date: "1 May 2024 – 1 July 2025",
      points: [
        "Developed a job portal web app, CareerBridge, to streamline hiring and job-seeking processes.",
        "Implemented features like user authentication, profile handling, and job application workflows.",
        "Worked with Node.js and MongoDB to build scalable backend services and data management.",
        "Optimized API response times by 35% through efficient query handling and indexing.",
        "Collaborated with frontend developers to integrate REST APIs smoothly.",
      ],
    },
  ];

  return (
    <section id="experience" className="bg-[#141415] text-white py-16 px-6 -mt-10">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 underline decoration-[#9997DD] decoration-4 underline-offset-8">
                    Experience
                </h2>
        
        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-6 border-l-4 border-[#9997DD] hover:border-[#b2b0f0] transition-colors"
            >
            
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-xl font-semibold">
                  {exp.company} <span className="text-[#9997DD]">|</span> {exp.role}
                </h3>
                <p className="text-gray-400 text-sm">{exp.date}</p>
              </div>
              <ul className="mt-4 space-y-2 text-gray-300 text-sm leading-relaxed">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-[#9997DD] mr-2">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
