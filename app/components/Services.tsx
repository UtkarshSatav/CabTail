"use client";

import { Plane, MapPin, CarFront } from "lucide-react";
import ServiceCard from "./ServiceCard";

export default function Services() {
    const services = [
        {
            title: "Airport to Hometown",
            description: "Dedicated pre-planned rides from Delhi Airport directly to your hometown. Verified drivers and zero cancellations.",
            icon: Plane,
            href: "#book",
        },
        {
            title: "Delhi/NCR Local",
            description: "Safe and comfortable rides within Delhi, Noida, and Gurgaon. Perfect for daily commutes or shopping trips.",
            icon: MapPin,
            href: "#book",
        },
        {
            title: "Outstation Trips",
            description: "One-way and round-trip bookings for Jaipur, Agra, Himachal, and more. Transparent per-km pricing.",
            icon: CarFront,
            href: "#book",
        },
    ];

    return (
        <section id="services" className="py-20 bg-[var(--bg-surface)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-heading)] mb-4">
                        Services Designed for You
                    </h2>
                    <p className="text-lg text-[var(--text-body)]">
                        Whether it's a long journey home or a quick ride in the city, we have a specialized fleet for every need.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
}
