"use client";

import React, { useState } from "react";
import { useInView } from "react-intersection-observer";

export default function SkillSection() {
  const [animated, setAnimated] = useState(false);

  const { ref } = useInView({
    threshold: 0.2,
    triggerOnce: true,
    onChange: (inView) => {
      if (inView) setAnimated(true);
    },
  });

  const skills = [
    { name: "Node.js", level: 100 },
    { name: "REST APIs", level: 100 },
    { name: "JavaScript", level: 90 },
    { name: "C++", level: 65 },
    { name: "Python", level: 30 },
    { name: "MongoDB", level: 85 },
    { name: "React", level: 70 },
    { name: "Next.js", level: 70 },
    { name: "Flutter", level: 50 },
    { name: "CSS", level: 88 },
    { name: "HTML", level: 90 },
    { name: "SQL", level: 70 },
    { name: "Bootstrap", level: 75 },
    { name: "Git & GitHub", level: 80 },
    { name: "Postman", level: 75 },
    { name: "Hoppscotch", level: 90 },
  ];

  return (
    <section id="skills" className="py-16 bg-[#222225] text-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 underline decoration-[#9997DD] decoration-4 underline-offset-8">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span className="font-medium">{skill.name}</span>
                <span className="text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-[#9997DD] to-[#EFA132] transition-all duration-1000 ease-in-out"
                  style={{
                    width: animated ? `${skill.level}%` : "0%",
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
