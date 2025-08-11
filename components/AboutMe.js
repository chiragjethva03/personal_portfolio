// components/AboutMe.jsx
"use client";

import Image from "next/image";

export default function AboutMe() {
  return (
    <section className="bg-darkCustom text-white py-16 px-6 md:px-20 -mt-15">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
          More About <span className="text-yellowCustom">Me</span>
        </h2>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <Image
              src="/icons/chiragjethva.jpg" // replace with your image path
              alt="Chirag Jethva"
              width={360}
              height={360}
              className="rounded-xl shadow-lg object-cover"
            />
          </div>

          {/* Text */}
          <div>
            <p className="text-lg leading-relaxed mb-5">
              I’m <span className="text-yellowCustom">Chirag Jethva</span>, a Full Stack Web Developer with{" "}
              <b>1.5 years of experience</b> and a proven track record of delivering{" "}
              <b>20+ diverse projects</b>. My expertise spans across{" "}
              Angular, React, HTML, CSS, TypeScript, Flutter, Laravel, Node.js, Next.js, PHP,
              MySQL, MongoDB, Firebase, AWS, and MS SQL Server.
            </p>
            <p className="text-lg leading-relaxed mb-5">
              I have a passion for building scalable, high-quality solutions that create
              a meaningful impact. Apart from technical skills, I believe in understanding
              client needs deeply and turning them into reality with clean, efficient code.
            </p>
            <p className="text-lg leading-relaxed">
              Outside coding, I enjoy exploring new tech trends, traveling, and working on
              creative side projects. My ultimate goal is to combine technology and creativity
              to deliver products that people love to use.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
