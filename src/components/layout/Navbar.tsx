"use client";

import { Search, Bell, Settings, ChevronDown } from "lucide-react";

export default function Navbar() {
    return (
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-secondary sticky top-0 z-10 px-8 flex items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-96 max-w-lg">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                    type="text"
                    placeholder="Search projects, skills..."
                    className="w-full bg-bg-light border border-transparent focus:border-primary/20 focus:bg-white rounded-xl py-2.5 pl-11 pr-4 outline-none transition-all duration-200 text-text-dark"
                />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                <button className="relative p-2 text-text-muted hover:bg-gray-50 rounded-lg transition-all">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                </button>

                <button className="p-2 text-text-muted hover:bg-gray-50 rounded-lg transition-all">
                    <Settings className="w-5 h-5" />
                </button>

                <div className="h-8 w-px bg-gray-100 mx-1" />

                <div className="flex items-center gap-3 pl-2 cursor-pointer group">
                    <div className="text-right">
                        <p className="text-sm font-bold text-text-dark">Darshan Karna</p>
                        <p className="text-xs text-text-muted">Data Scientist & Marketer</p>
                    </div>
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold border-2 border-white overflow-hidden">
                        {/* Placeholder for avatar */}
                        DK
                    </div>
                    <ChevronDown className="w-4 h-4 text-text-muted group-hover:text-text-dark transition-all" />
                </div>
            </div>
        </header>
    );
}
