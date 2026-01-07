import { LucideIcon } from "lucide-react";
import Link from "next/link"; // Added Link import

interface ServiceCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    href?: string; // Optional link
}

export default function ServiceCard({ title, description, icon: Icon, href }: ServiceCardProps) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-secondary-light)] flex items-center justify-center text-[var(--color-secondary)] mb-4 group-hover:scale-110 transition-transform">
                <Icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-heading)] mb-2">{title}</h3>
            <p className="text-[var(--text-body)] mb-4 leading-relaxed">{description}</p>
            {href && (
                <Link href={href} className="text-[var(--color-secondary)] font-medium hover:text-[var(--color-primary)] inline-flex items-center gap-1 transition-colors">
                    Learn more &rarr;
                </Link>
            )}
        </div>
    );
}
