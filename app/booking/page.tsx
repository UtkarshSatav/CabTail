"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";
import { Calendar, Clock, MapPin, Users, Phone, Mail } from "lucide-react";

export default function BookingPage() {
    const [formData, setFormData] = useState({
        pickup: "",
        drop: "",
        date: "",
        time: "",
        passengers: "",
        phone: "",
        email: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Booking Data:", formData);
        alert("Booking request submitted! (Simulation)");
    };

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="pt-20 lg:pt-24 min-h-screen flex flex-col">
                <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-">
                        {/* Left Side - Context */}
                        <div className="lg:col-span-6 flex flex-col justify-start">
                            <div className="mb-8">
                                <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--text-heading)] mb-4 tracking-tight leading-tight">
                                    Let's Talk. <br />
                                    Schedule a Ride
                                </h1>
                            </div>

                            {/* Social/Trust Badges Placeholder */}
                            <div className="flex gap-4 mb-10 overflow-hidden">
                                <div className="bg-white border border-gray-200 rounded-md px-3 py-1.5 flex items-center gap-2 shadow-sm">
                                    <span className="font-bold text-gray-700">Google</span> <span className="text-yellow-500">★★★★★</span>
                                </div>
                                <div className="bg-white border border-gray-200 rounded-md px-3 py-1.5 flex items-center gap-2 shadow-sm">
                                    <span className="font-bold text-gray-700">TripAdvisor</span> <span className="text-green-500">★★★★★</span>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-[var(--text-heading)] mb-6">
                                How can CabTale help your journey?
                            </h3>

                            <ul className="space-y-5 text-[var(--text-body)]">
                                <li className="flex items-start gap-3">
                                    <span className="text-[var(--color-secondary)] font-bold">–</span>
                                    <p className="leading-relaxed">
                                        <strong className="text-gray-900">Advanced Safety Features:</strong> Our fleet is equipped with state-of-the-art dashcams and real-time monitoring to ensure your peace of mind on every mile.
                                    </p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-[var(--color-secondary)] font-bold">–</span>
                                    <p className="leading-relaxed">
                                        <strong className="text-gray-900">Transparent Pricing Model:</strong> Digitize your travel expenses with fixed per-km rates. No hidden surges or surprise costs at the end of your trip.
                                    </p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-[var(--color-secondary)] font-bold">–</span>
                                    <p className="leading-relaxed">
                                        <strong className="text-gray-900">Live Journey Tracking:</strong> Track your ride in real-time with the CabTale dashboard. Share your live location with loved ones for added security.
                                    </p>
                                </li>
                            </ul>
                        </div>

                        {/* Right Side - Form */}
                        <div className="lg:col-span-6">
                            <form onSubmit={handleSubmit} className="bg-white space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Phone Number*</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <Phone size={18} />
                                            </div>
                                            <input
                                                type="tel"
                                                name="phone"
                                                placeholder="10-digit number"
                                                pattern="[0-9]{10}"
                                                required
                                                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-secondary)] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                                value={formData.phone}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Email Address*</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <Mail size={18} />
                                            </div>
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="john@example.com"
                                                required
                                                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-secondary)] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                                value={formData.email}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Pickup Location*</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <MapPin size={18} />
                                            </div>
                                            <input
                                                type="text"
                                                name="pickup"
                                                placeholder="Enter pickup address"
                                                required
                                                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-secondary)] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                                value={formData.pickup}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Drop Location*</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <MapPin size={18} />
                                            </div>
                                            <input
                                                type="text"
                                                name="drop"
                                                placeholder="Enter drop address"
                                                required
                                                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-secondary)] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                                value={formData.drop}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Date*</label>
                                        <div className="relative">
                                            <input
                                                type="date"
                                                name="date"
                                                required
                                                className="block w-full pl-3 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-secondary)] focus:border-transparent outline-none transition-all text-gray-600"
                                                value={formData.date}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Time*</label>
                                        <div className="relative">
                                            <input
                                                type="time"
                                                name="time"
                                                required
                                                className="block w-full pl-3 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-secondary)] focus:border-transparent outline-none transition-all text-gray-600"
                                                value={formData.time}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Passengers*</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <Users size={18} />
                                            </div>
                                            <input
                                                type="number"
                                                name="passengers"
                                                placeholder="1"
                                                min="1"
                                                required
                                                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-secondary)] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                                value={formData.passengers}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Additional Instructions (Optional)</label>
                                    <textarea
                                        className="block w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-secondary)] focus:border-transparent outline-none transition-all placeholder:text-gray-400 h-32 resize-none"
                                        placeholder="Any specific landmarks or requirements..."
                                    ></textarea>
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full bg-[var(--color-primary)] text-white font-bold text-lg py-4 rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors shadow-lg hover:shadow-xl transform active:scale-[0.98] duration-200"
                                    >
                                        Confirm Booking
                                    </button>
                                    <p className="text-xs text-gray-500 mt-4 text-center">
                                        By clicking Confirm Booking, you agree to our Terms of Service and Privacy Policy. CabTale verifies all rides for maximum safety.
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
