"use client";

import Image from "next/image";
import { Check } from "lucide-react";

const PriceCard = ({ title, price, image, features, recommended = false }: { title: string, price: string, image: string, features: string[], recommended?: boolean }) => (
    <div className={`relative bg-white rounded-2xl overflow-hidden shadow-lg border ${recommended ? 'border-[var(--color-secondary)] ring-2 ring-[var(--color-secondary)] ring-offset-2' : 'border-gray-100'} hover:shadow-xl transition-all duration-300 flex flex-col`}>
        {recommended && (
            <div className="bg-[var(--color-secondary)] text-white text-xs font-bold px-4 py-1 absolute top-0 right-0 rounded-bl-xl z-10">
                RECOMMENDED
            </div>
        )}
        <div className="h-48 w-full relative bg-gray-50">
            <Image src={image} alt={title} fill className="object-cover" />
        </div>
        <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-2xl font-bold text-[var(--text-heading)] mb-1">{title}</h3>
            <div className="text-3xl font-extrabold text-[var(--color-primary)] mb-6">
                {price} <span className="text-sm font-medium text-gray-500">/ km</span>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
                {features.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[var(--text-body)]">
                        <Check className="text-[var(--color-secondary)] shrink-0" size={18} />
                        {item}
                    </li>
                ))}
            </ul>
            <button className={`w-full py-3 rounded-lg font-bold transition-colors ${recommended ? 'bg-[var(--color-secondary)] text-white hover:bg-[#5a7bc4]' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                Choose {title}
            </button>
        </div>
    </div>
);

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-[var(--bg-app)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-heading)] mb-4">
                        Transparent Pricing
                    </h2>
                    <p className="text-lg text-[var(--text-body)]">
                        No hidden surges. Pay only for what you ride. Calculated per kilometer to ensure fairness.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <PriceCard
                        title="Hatchback"
                        price="₹11"
                        image="/images/hachback.jpg" // Using Sedan image as generic car for now, ideally strictly hatchback
                        features={["4 Seats", "AC Available", "City Rides", "Budget Friendly"]}
                    />
                    <PriceCard
                        title="Sedan"
                        price="₹13"
                        image="/images/sedan.jpg"
                        recommended={true}
                        features={["4 Seats", "Extra Boot Space", "High Comfort", "Ideal for Outstation"]}
                    />
                    <PriceCard
                        title="SUV"
                        price="₹15"
                        image="/images/suv.jpg"
                        features={["6-7 Seats", "Premium Comfort", "Great for Hills", "Group Travel"]}
                    />
                </div>
            </div>
        </section>
    );
}
