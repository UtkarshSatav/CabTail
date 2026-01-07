"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Safety() {
    const features = [
        "AI-Powered Dashcams in every car",
        "Real-time Motion & Sound Alerts",
        "Live Monitoring by CabTale Captains",
        "Emergency SOS for You & Your Family",
    ];

    return (
        <section id="safety" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <div className="order-2 lg:order-1">
                        <span className="text-[var(--color-secondary)] font-bold text-sm tracking-widest uppercase mb-2 block">
                            Uncompromised Safety
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-heading)] mb-6 leading-tight">
                            We Don't Just Drive. <br />
                            <span className="text-[var(--color-primary)]">We Protect.</span>
                        </h2>
                        <p className="text-lg text-[var(--text-body)] mb-8 leading-relaxed">
                            Every CabTale ride is monitored by our advanced safety stack. From dashcams detecting anomalies to real-time alerts sent to your loved ones, we ensure you are never alone on the road.
                        </p>

                        <ul className="space-y-4 mb-10">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-center gap-3 text-[var(--text-heading)] font-medium">
                                    <CheckCircle2 className="text-[var(--color-secondary)] flex-shrink-0" size={24} />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="px-8 py-3 bg-[var(--color-primary)] text-white rounded-lg font-semibold hover:bg-[var(--color-primary-dark)] transition-colors">
                            Explore Safety Tech
                        </button>
                    </div>

                    {/* Visuals */}
                    <div className="order-1 lg:order-2 relative">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="relative z-10"
                        >
                            <div className="relative h-[300px] md:h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                                <Image
                                    src="/images/dashcam.png"
                                    alt="AI Dashcam"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </motion.div>

                        {/* Floating Alert Mockup */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="absolute -bottom-12 -left-12 w-48 md:w-64 h-auto z-20 drop-shadow-2xl"
                        >
                            <Image
                                src="/images/app-alert.png"
                                alt="Safety Alert App"
                                width={256}
                                height={512}
                                className="rounded-xl border-4 border-white"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
