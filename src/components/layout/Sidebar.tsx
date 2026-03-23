"use client";

import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Briefcase,
    Lightbulb,
    Sparkles,
    Settings,
    LogOut
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: Briefcase, label: "Projects", href: "#projects" },
    { icon: Lightbulb, label: "Skills", href: "#skills" },
    { icon: Sparkles, label: "Services", href: "#services" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-midnight/30 backdrop-blur-3xl border-r border-primary/20 h-screen sticky top-0 flex flex-col p-6 overflow-y-auto">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-10 px-2">
                <div className="w-8 h-8 bg-primary shadow-[0_0_15px_rgba(124,58,237,0.5)] rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-sm transform rotate-45" />
                </div>
                <span className="text-xl font-bold text-text-bright">Darshan.</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                                isActive
                                    ? "bg-primary/20 text-primary font-medium border border-primary/30 shadow-[0_0_10px_rgba(124,58,237,0.2)]"
                                    : "text-text-dim hover:bg-primary/10 hover:text-text-bright"
                            )}
                        >
                            <item.icon className={cn(
                                "w-5 h-5",
                                isActive ? "text-primary drop-shadow-md" : "text-text-dim group-hover:text-text-bright"
                            )} />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Actions */}
            <div className="mt-auto pt-6 border-t border-primary/20 space-y-2">
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-dim hover:bg-primary/10 hover:text-text-bright w-full transition-all duration-200">
                    <Settings className="w-5 h-5" />
                    <span>Settings</span>
                </button>
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-accent hover:bg-accent/10 hover:text-accent w-full transition-all duration-200 drop-shadow-sm">
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}
