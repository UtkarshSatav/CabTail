"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Change state if scrolled more than 10px
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Text color class based on scroll state
    const textColorClass = isScrolled ? "text-gray-600" : "text-white/90";
    const hoverColorClass = isScrolled ? "hover:text-[var(--color-secondary)]" : "hover:text-white";
    const logoColorClass = isScrolled ? "text-[var(--color-primary)]" : "text-white";

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled
                ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-0"
                : "bg-transparent border-transparent py-2"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className={`text-2xl font-bold transition-colors ${logoColorClass}`}>
                            CabTale
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link
                            href="/"
                            className={`${textColorClass} ${hoverColorClass} font-medium transition-colors`}
                        >
                            Home
                        </Link>
                        <Link
                            href="/services"
                            className={`${textColorClass} ${hoverColorClass} font-medium transition-colors`}
                        >
                            Services
                        </Link>
                        <Link
                            href="#safety"
                            className={`${textColorClass} ${hoverColorClass} font-medium transition-colors`}
                        >
                            Safety
                        </Link>
                        <Link
                            href="#pricing"
                            className={`${textColorClass} ${hoverColorClass} font-medium transition-colors`}
                        >
                            Pricing
                        </Link>
                        <Link
                            href="/booking"
                            className="px-5 py-2.5 bg-[var(--color-primary)] text-white rounded-full font-semibold hover:bg-[var(--color-primary-dark)] transition-colors inline-flex items-center gap-2 shadow-lg"
                        >
                            <Phone size={18} />
                            Book Now
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`${isScrolled ? "text-gray-600" : "text-white"} hover:text-opacity-80 focus:outline-none transition-colors`}
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 absolute w-full shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <Link
                            href="#home"
                            className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-[var(--color-secondary)] hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="/services"
                            className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-[var(--color-secondary)] hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Services
                        </Link>
                        <Link
                            href="#safety"
                            className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-[var(--color-secondary)] hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Safety
                        </Link>
                        <Link
                            href="#pricing"
                            className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-[var(--color-secondary)] hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Pricing
                        </Link>
                        <div className="pt-4">
                            <Link
                                href="/booking"
                                className="block w-full text-center px-4 py-3 bg-[var(--color-primary)] text-white rounded-lg font-semibold hover:bg-[var(--color-primary-dark)]"
                                onClick={() => setIsOpen(false)}
                            >
                                Book a Ride
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
