"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonials() {
    const reviews = [
        {
            name: "Rohit Verma",
            location: "Travelled Delhi to Jaipur",
            text: "The dashcam feature really gave me peace of mind. The driver was professional and the car was spotless. best outstation experience!",
        },
        {
            name: "Priya Singh",
            location: "Late Night Airport Drop",
            text: "As a solo female traveller, safety is my priority. The live tracking link I shared with my parents worked perfectly. Highly recommend CabTale.",
        },
        {
            name: "Anjali Gupta",
            location: "Family Trip to Agra",
            text: "Booked an SUV for my family. Transparent pricing, no bargaining headache. The captain support was a nice touch.",
        },
    ];

    return (
        <section id="testimonials" className="py-24 bg-[var(--bg-surface)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-heading)] mb-4">
                        Trusted by Travelers
                    </h2>
                    <p className="text-lg text-[var(--text-body)]">
                        See why thousands of passengers choose CabTale for their journeys.
                    </p>
                </div>

                <div className="relative overflow-hidden">
                    {/* Gradient Masks */}
                    <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[var(--bg-surface)] to-transparent z-10" />
                    <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[var(--bg-surface)] to-transparent z-10" />

                    <motion.div
                        className="flex gap-8 w-max"
                        animate={{ x: "-50%" }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    >
                        {[...reviews, ...reviews].map((review, index) => (
                            <div key={index} className="w-[350px] md:w-[450px] bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative mb-4">
                                <Quote className="text-[var(--color-secondary-light)] absolute top-6 right-6" size={48} />
                                <p className="text-[var(--text-body)] text-lg italic mb-6 relative z-10">"{review.text}"</p>
                                <div>
                                    <h4 className="font-bold text-[var(--text-heading)]">{review.name}</h4>
                                    <p className="text-sm text-gray-500">{review.location}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
