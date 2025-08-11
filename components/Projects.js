"use client";
import Image from "next/image";

export default function ProjectSection() {
    const projects = [
        {
            title: "Sarvam (On Going)",
            description: `Sarvam is a cultural and historical discovery platform connecting users 
      to heritage sites, local experiences, and events. Built with Flutter for 
      a seamless mobile experience, and powered by Node.js on the backend. 
      The aim is to bridge people and culture through a modern app interface. 
      Currently under active development with continuous updates.`,
            image: "/sarvamframe.svg", // dummy path
            link: "https://github.com/chiragjethva03/SARVAM-v2---Frontend",
            tech: [
                "/icons/flutter.svg",
                "/icons/node.svg",
                "/icons/firebase.png",
                "/icons/mongo.svg"
            ],
            live: false,
        },
        {
            title: "KnC Future Tech",
            description: `The official website for KnC Future Tech showcasing IT services, 
      portfolio, and contact forms. Built with Next.js for blazing-fast 
      performance and optimized SEO. Designed to be responsive and 
      modern for a professional online presence. 
      Fully deployed and live for public viewing.`,
            image: "/knc.png", // dummy path
            link: "https://kncfuturetech.com",
            tech: [
                "/icons/next.svg"
            ],
            live: true,
        },
        {
            title: "Career Bridge",
            description: `Career Bridge is a MERN-based job portal allowing companies to post jobs 
      and candidates to apply. Employers can manage applicants easily while 
      job seekers can track their applications. 
      Built with MongoDB, Express, React, and Node.js, 
      it’s a full-stack solution for hiring and job search.`,
            image: "/careerbridgep.png", // dummy path
            link: "https://github.com/chiragjethva03/CareerBridge-",
            tech: [
                "/icons/mongo.svg",
                "/icons/express.svg",
                "/icons/react.svg",
                "/icons/node.svg"
            ],
            live: false,
        },
    ];

    return (
        <section id="projects" className="bg-[#141415] text-white py-16 px-6 -mt-10">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12 underline decoration-[#9997DD] decoration-4 underline-offset-8">
                    Projects
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="bg-[#222225] rounded-xl overflow-hidden shadow-lg hover:scale-105 transform transition duration-300 flex flex-col"
                        >

                            <Image
                                src={project.image}
                                alt={project.title}
                                width={500}
                                height={300}
                                className="object-cover w-full h-48"
                            />

                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Tech Stack Icons */}
                                <div className="flex space-x-3 text-xl text-[#9997DD] mb-6">
                                    {project.tech.map((iconPath, i) => (
                                        <Image
                                            key={i}
                                            src={iconPath}
                                            alt="Tech Icon"
                                            width={24}
                                            height={24}
                                            className="object-contain"
                                        />
                                    ))}
                                </div>

                                {/* Link Button */}
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg text-white"
                                    style={{ backgroundColor: "#9997DD" }}
                                >
                                    {project.live ? "Live Link" : (
                                        <>
                                            <Image
                                                src="/icons/github.png"
                                                alt="GitHub"
                                                width={20}
                                                height={20}
                                            />
                                            GitHub
                                        </>
                                    )}
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
