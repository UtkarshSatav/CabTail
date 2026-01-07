"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Plane, MapPin, RefreshCw, Map } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ServicesPage() {
    const services = [
        {
            title: "Outstation Trips",
            description: "Long-distance one-way rides from Delhi/NCR to other cities or states (like Jaipur, Himachal, Agra), meant for travelers who need a single intercity drop with safety-focused cabs.",
            icon: MapPin,
            image: "/images/Outstation.jpg",
        },
        {
            title: "Outstation Trips – Round Trip",
            description: "Intercity rides where the cab takes you from Delhi/NCR to another city and brings you back, designed for short vacations, business visits, or family trips where return travel is planned in advance.",
            icon: RefreshCw,
            image: "/images/Round.jpg",
        },
        {
            title: "Airport Transfer",
            description: "Dedicated pickups and drops between Delhi Airport and the passenger’s home or hometown, aimed at removing last-minute taxi stress with verified drivers, transparent pricing, and 24/7 support.",
            icon: Plane,
            image: "/images/Airport.jpg",
        },
        {
            title: "Custom Trips",
            description: "Flexible rides tailored to the passenger’s route and schedule, suitable for multi-stop plans, special routes, or personalized outstation plans that do not fit standard point‑to‑point options.",
            icon: Map,
            image: "/images/Custom.jpg",
        },
    ];

    return (
        <main className="min-h-screen bg-[var(--bg-app)]">
            <Navbar />

            {/* Page Header */}
            <div className="bg-[var(--color-primary)] pt-32 pb-16 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
                    <p className="text-lg text-gray-200 max-w-2xl mx-auto">
                        Explore our wide range of safe and reliable travel options tailored for your needs.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group cursor-default overflow-hidden"
                        >
                            <div className="h-80 relative w-full">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-[var(--text-heading)] mb-4 group-hover:text-[var(--color-primary)] transition-colors duration-300">{service.title}</h3>
                                <p className="text-[var(--text-body)] leading-relaxed text-lg">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    );
}
