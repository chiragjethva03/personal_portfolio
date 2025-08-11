"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useSwipeable } from "react-swipeable";

export default function TestimonialsSection() {
    const testimonials = [
        {
            name: "Chintan Patel",
            feedback:
                "I had a great experience working with Chirag on our recent project. He was professional, efficient, and consistently delivered high-quality work on time. His clear communication and strong technical skills made the entire process smooth and collaborative. I highly recommend Chirag to anyone looking for reliable and skilled support.",
            image: "/icons/profile.png",
            linkedin: "https://www.linkedin.com/services/page/00059432a829008513/",
        },
        {
            name: "Riya Bamaniya",
            feedback:
                "We are incredibly impressed with the functionality and user experience of the new system. Thank you for your commitment to excellence",
            image: "/icons/woman.png",
            linkedin: "https://www.linkedin.com/services/page/00059432a829008513/",
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    // Detect screen size
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize(); // Initial check
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handlers = useSwipeable({
        onSwipedLeft: () =>
            setCurrentIndex((prev) => (prev + 1) % testimonials.length),
        onSwipedRight: () =>
            setCurrentIndex((prev) =>
                prev === 0 ? testimonials.length - 1 : prev - 1
            ),
        preventDefaultTouchmoveEvent: true,
        trackMouse: true,
    });

    return (
        <section className="py-16 px-4 bg-gradient-to-b from-gray-900 to-black text-white">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-10 underline decoration-[#9997DD] decoration-4 underline-offset-8">
                    Testimonials
                </h2>

                {/* Container */}
                <div
                    {...(isMobile ? handlers : {})}
                    className="overflow-hidden relative"
                >
                    <div
                        className={`flex transition-transform duration-500 ease-in-out ${!isMobile ? "gap-6 justify-center flex-wrap" : ""
                            }`}
                        style={{
                            transform: isMobile
                                ? `translateX(-${currentIndex * 100}%)`
                                : "none",
                        }}
                    >
                        {testimonials.map((t, i) => (
                            <div
                                key={i}
                                className={`${isMobile ? "min-w-full" : "w-[calc(50%-12px)]"
                                    } px-4 flex justify-center`}
                            >
                                <div className="bg-[#222225] rounded-xl shadow-lg p-6 max-w-md w-full flex flex-col items-center text-center border border-[#9997DD]/30">
                                    <Image
                                        src={t.image}
                                        alt={t.name}
                                        width={100}
                                        height={100}
                                        className="rounded-full mb-4 border-4 border-[#9997DD]"
                                    />
                                    <p className="italic text-lg mb-4 text-gray-400">
                                        &quot;{t.feedback}&quot;
                                    </p>

                                    <h4 className="font-semibold text-xl">{t.name}</h4>
                                    <a
                                        href={t.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-3 inline-block text-blue-400 hover:text-blue-500"
                                    >
                                        View on LinkedIn
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dot Indicators for mobile only */}
                {isMobile && (
                    <div className="flex justify-center mt-6 space-x-3">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentIndex(i)}
                                className={`w-3 h-3 rounded-full transition-all ${currentIndex === i ? "bg-[#EFA132]" : "bg-gray-500"
                                    }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
