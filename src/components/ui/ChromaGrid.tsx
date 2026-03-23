"use client";

import { useRef, useEffect, MouseEvent } from 'react';
import { gsap } from 'gsap';
import './ChromaGrid.css';
import { LucideIcon } from 'lucide-react';

export interface ChromaGridItem {
    title: string;
    subtitle: string;
    level: string;
    progress?: string;
    bgClass?: string;
    colorClass?: string;
    icon: LucideIcon;
    borderColor?: string;
    gradient?: string;
    url?: string;
}

interface ChromaGridProps {
    items: ChromaGridItem[];
    className?: string;
    radius?: number;
    columns?: number;
    rows?: number;
    damping?: number;
    fadeOut?: number;
    ease?: string;
}

type QuickSetter = (value: number) => void;

export const ChromaGrid = ({
    items,
    className = '',
    radius = 300,
    columns = 2,
    rows = 2,
    damping = 0.45,
    fadeOut = 0.6,
    ease = 'power3.out'
}: ChromaGridProps) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const fadeRef = useRef<HTMLDivElement>(null);
    const setX = useRef<QuickSetter | null>(null);
    const setY = useRef<QuickSetter | null>(null);
    const pos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;
        setX.current = gsap.quickSetter(el, '--x', 'px') as QuickSetter;
        setY.current = gsap.quickSetter(el, '--y', 'px') as QuickSetter;
        const { width, height } = el.getBoundingClientRect();
        pos.current = { x: width / 2, y: height / 2 };
        setX.current(pos.current.x);
        setY.current(pos.current.y);
    }, []);

    const moveTo = (x: number, y: number) => {
        gsap.to(pos.current, {
            x,
            y,
            duration: damping,
            ease,
            onUpdate: () => {
                setX.current?.(pos.current.x);
                setY.current?.(pos.current.y);
            },
            overwrite: true
        });
    };

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!rootRef.current) return;
        const r = rootRef.current.getBoundingClientRect();
        moveTo(e.clientX - r.left, e.clientY - r.top);
        gsap.to(fadeRef.current, { opacity: 1, duration: 0.25, overwrite: true });
    };

    const handleLeave = () => {
        gsap.to(fadeRef.current, {
            opacity: 0,
            duration: fadeOut,
            overwrite: true
        });
    };

    const handleCardClick = (url?: string) => {
        if (url) {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    const handleCardMove = (e: MouseEvent<HTMLElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    };

    return (
        <div
            ref={rootRef}
            className={`chroma-grid ${className}`}
            style={{
                '--r': `${radius}px`,
                '--cols': columns,
                '--rows': rows
            } as React.CSSProperties}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
        >
            {items.map((item, i) => {
                const Icon = item.icon;
                return (
                    <article
                        key={i}
                        className="chroma-card premium-card group"
                        onMouseMove={handleCardMove}
                        onClick={() => handleCardClick(item.url)}
                        style={{
                            '--card-border': item.borderColor || 'transparent',
                            '--card-gradient': item.gradient,
                            cursor: item.url ? 'pointer' : 'default'
                        } as React.CSSProperties}
                    >
                        {/* Interactive Border and Inner Glow Handled By CSS */}

                        <div className="relative z-10 flex flex-col h-full">
                            <div className={`w-14 h-14 rounded-2xl ${item.bgClass || 'bg-white/5'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`} style={{ color: item.borderColor }}>
                                <Icon className="w-8 h-8" />
                            </div>

                            <h4 className="text-xl font-bold text-text-bright mb-2">{item.title}</h4>
                            <p className="text-xs font-bold text-text-dim uppercase tracking-tighter mb-4">{item.level}</p>

                            <div className="space-y-4 mt-auto">
                                <p className="text-[13px] font-medium text-text-dim block min-h-[30px] leading-relaxed">{item.subtitle}</p>

                                {item.progress && (
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-[10px] font-black text-text-dim/50 uppercase tracking-widest">
                                            <span>Proficiency</span>
                                            <span className="text-text-dim">{item.progress}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ${item.colorClass || 'bg-primary'}`}
                                                style={{ width: item.progress }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </article>
                );
            })}

            {/* GSAP Tracking Overlay */}
            <div ref={fadeRef} className="chroma-overlay" style={{ opacity: 0 }} />
        </div>
    );
};

export default ChromaGrid;
