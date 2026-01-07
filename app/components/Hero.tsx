"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero-bg.jpg"
                    alt="CabTale Safe Travel"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
                <div className="max-w-xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-secondary-light)] text-[var(--color-primary-dark)] text-sm font-semibold mb-6">
                            <ShieldCheck size={16} />
                            #1 Safe Outstation Cabs in Delhi/NCR
                        </span>
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Detailed Safety. <br />
                            <span className="text-[var(--color-accent)]">Transparent Fares.</span>
                        </h1>
                        <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                            Your trusted partner for Airport to Hometown transfers and long-distance travel.
                            Experience smart-safe rides with 24/7 monitoring.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="px-8 py-4 bg-[var(--color-secondary)] text-white rounded-lg font-bold text-lg hover:bg-[#5a7bc4] transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                                Book Your Ride
                                <ArrowRight size={20} />
                            </button>
                            <button className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-lg font-semibold text-lg hover:bg-white/20 transition-colors">
                                View Rates
                            </button>
                        </div>

                        <div className="mt-12 flex items-center gap-8 text-white/80 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                                Verified Drivers
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                                Live Tracking
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                                No Hidden Charges
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
