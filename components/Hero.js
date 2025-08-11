"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="text-white">
            <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-8 py-14 sm:py-16 md:py-24 grid gap-10 md:gap-14 md:grid-cols-2 items-center">
                {/* LEFT: Text */}
                <div className="mt-[50px] sm:mt-0 text-left">
                    <h1 className="text-3xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
                        Hi, I&apos;m <span className="text-[#EFA132]">Chirag Jethva</span>!
                    </h1>


                    <p className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg text-white/85 md:max-w-xl">
                        <Link
                            href="https://kncfuturetech.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#EFA132] hover:underline"
                        >
                            Founder @KnC Future Tech
                        </Link>{" "}
                        | Helping US startups build scalable MVPs that users love | Custom Software &amp; App Development | Let’s Launch Fast
                    </p>


                    {/* Socials + CTA */}
                    <div className="mt-5 sm:mt-7 flex justify-start items-center gap-3 sm:gap-4">
                        <Social icon="/linkedin.png" href="https://www.linkedin.com/in/jethvachirag23/" />
                        <Social icon="/twitter.png" href="https://x.com/chiragjethva23?t=1mJUh0NhxtaoglFcK4bKLQ&s=09" />
                        <Social icon="/inta.png" href="https://www.instagram.com/_chiragjethva03?igsh=eTRqamJoc2IzMHQ4" />

                        <Link
                            href="https://drive.google.com/file/d/1MezTy0o-MIXzbTsFiFJxM0rfW3Ey6Q-G/view"
                            className="inline-flex items-center rounded-xl px-4 sm:px-5 py-2 sm:py-2.5 text-sm sm:text-base md:text-lg font-semibold
                         bg-[#9B97E7] hover:bg-[#8b86df] transition shadow-sm"
                        >
                            Resume
                        </Link>
                    </div>
                </div>

                {/* RIGHT: Profile + Orbit */}
                <div className="relative mx-auto w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] md:w-[360px] md:h-[360px] lg:w-[330px] lg:h-[320px] md:mt-[15px]">
                    {/* Outer ring (middle layer) */}
                    <div className="absolute inset-0 z-10 rounded-full border border-white/10" />

                    {/* Orbiting icons (TOP layer) */}
                    <div className="absolute -inset-1 z-20 pointer-events-none animate-[spin_18s_linear_infinite] motion-reduce:animate-none">
                        {/* Cardinal points */}
                        {/* Cardinal points */}
                        <OrbitIcon className="top-0 left-1/2 -translate-x-1/2">
                            <Image src="/icons/js.svg" alt="JavaScript" width={24} height={24} className="object-contain" />
                        </OrbitIcon>

                        <OrbitIcon className="top-1/2 right-0 -translate-y-1/2">
                            <Image src="/icons/node.svg" alt="Node.js" width={24} height={24} className="object-contain" />
                        </OrbitIcon>

                        <OrbitIcon className="bottom-0 left-1/2 -translate-x-1/2">
                            <Image src="/icons/python.svg" alt="Python" width={24} height={24} className="object-contain" />
                        </OrbitIcon>

                        <OrbitIcon className="top-1/2 left-0 -translate-y-1/2">
                            <Image src="/icons/react.svg" alt="React" width={24} height={24} className="object-contain" />
                        </OrbitIcon>

                        {/* Diagonal pairs */}
                        {/* Ruby & Java together */}
                        <OrbitIcon className="top-5 sm:top-6 right-8 sm:right-10">
                            <Image src="/icons/next.svg" alt="Ruby" width={24} height={24} className="object-contain" />
                        </OrbitIcon>
                        <OrbitIcon className="bottom-5 sm:bottom-6 left-8 sm:left-10">
                            <Image src="/icons/java.svg" alt="Java" width={24} height={24} className="object-contain" />
                        </OrbitIcon>

                        {/* Flutter & Next.js together */}
                        <OrbitIcon className="bottom-5 sm:bottom-6 right-8 sm:right-10">
                            <Image src="/icons/flutter.svg" alt="Flutter" width={24} height={24} className="object-contain" />
                        </OrbitIcon>

                        {/* PHP alone (you can pair later if needed) */}
                        <OrbitIcon className="top-[15%] left-[15%]">
                            <Image src="/icons/php.svg" alt="PHP" width={24} height={24} className="object-contain" />
                        </OrbitIcon>

                    </div>

                    {/* Profile image (BASE layer) */}
                    <div className="absolute inset-5 sm:inset-6 z-0 rounded-full overflow-hidden">
                        <Image
                            src="/chirag.png"
                            alt="Chirag Jethva"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Accent ring (middle) */}
                    <div className="absolute inset-3 sm:inset-4 z-10 rounded-full ring-2 ring-[#EFA132]" />
                </div>
            </div>
        </section>
    );
}

/* ---------- helpers ---------- */

function Social({ icon, href = "#" }) {
    return (
        <Link
            href={href}
            className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-white/15
                 hover:bg-white/10 transition overflow-hidden bg-[#2a2a2e]"  // placeholder bg
            target="_blank"
            rel="noopener noreferrer"
            aria-label="social-link"
        >
            <Image
                src={icon} // Local image path in /public
                alt=""
                width={24}
                height={24}
                className="object-contain"
            />
        </Link>
    );
}

function OrbitIcon({ className = "", children }) {
    return (
        <div
            className={`absolute h-9 w-9 sm:h-10 sm:w-10 lg:h-11 lg:w-11 rounded-full bg-[#141415] flex items-center justify-center
                  shadow-[0_0_0_1px_rgba(255,255,255,0.08)] ${className}`}
        >
            <div className="h-5 w-5 sm:h-6 sm:w-6">{children}</div>
        </div>
    );
}
