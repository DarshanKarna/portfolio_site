"use client";

import { useRef, useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import './GooeyNav.css';
import ShimmerButton from './shimmer-button';

type NavEvent = MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>;

// Move pure/helper functions outside of the component to avoid React Compiler / ESLint warnings
const noise = (n = 1) => n / 2 - Math.random() * n;

const getXY = (distance: number, pointIndex: number, totalPoints: number) => {
    const angle = ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);
    return [distance * Math.cos(angle), distance * Math.sin(angle)];
};

const createParticle = (i: number, t: number, d: [number, number], r: number, particleCount: number, colors: string[]) => {
    const rotate = noise(r / 10);
    return {
        start: getXY(d[0], particleCount - i, particleCount),
        end: getXY(d[1] + noise(7), particleCount - i, particleCount),
        time: t,
        scale: 1 + noise(0.2),
        color: colors[Math.floor(Math.random() * colors.length)],
        rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10
    };
};

const makeParticles = (
    element: HTMLElement,
    particleDistances: [number, number],
    particleR: number,
    animationTime: number,
    timeVariance: number,
    particleCount: number,
    colors: string[]
) => {
    const d = particleDistances;
    const r = particleR;
    const bubbleTime = animationTime * 2 + timeVariance;
    element.style.setProperty('--time', `${bubbleTime}ms`);

    for (let i = 0; i < particleCount; i++) {
        const t = animationTime * 2 + noise(timeVariance * 2);
        const p = createParticle(i, t, d, r, particleCount, colors);
        element.classList.remove('active');

        setTimeout(() => {
            const particle = document.createElement('span');
            const point = document.createElement('span');
            particle.classList.add('particle');
            particle.style.setProperty('--start-x', `${p.start[0]}px`);
            particle.style.setProperty('--start-y', `${p.start[1]}px`);
            particle.style.setProperty('--end-x', `${p.end[0]}px`);
            particle.style.setProperty('--end-y', `${p.end[1]}px`);
            particle.style.setProperty('--time', `${p.time}ms`);
            particle.style.setProperty('--scale', `${p.scale}`);
            particle.style.setProperty('--color', p.color);
            particle.style.setProperty('--rotate', `${p.rotate}deg`);

            point.classList.add('point');
            particle.appendChild(point);
            element.appendChild(particle);
            requestAnimationFrame(() => {
                element.classList.add('active');
            });
            setTimeout(() => {
                try {
                    element.removeChild(particle);
                } catch {
                    // Do nothing
                }
            }, t);
        }, 30);
    }
};

const GooeyNav = ({
    items,
    animationTime = 600,
    particleCount = 15,
    particleDistances = [90, 10],
    particleR = 100,
    timeVariance = 300,
    colors = ['#7C3AED', '#F43F5E', '#4C1D95'],
    initialActiveIndex = 0
}: {
    items: { label: string; href: string }[];
    animationTime?: number;
    particleCount?: number;
    particleDistances?: [number, number];
    particleR?: number;
    timeVariance?: number;
    colors?: string[];
    initialActiveIndex?: number;
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const navRef = useRef<HTMLUListElement>(null);
    const filterRef = useRef<HTMLSpanElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);
    const [activeIndex, setActiveIndex] = useState(initialActiveIndex);
    const suppressScrollSpyRef = useRef(false);
    const suppressTimeoutRef = useRef<number | null>(null);

    const updateEffectPosition = (element: HTMLElement) => {
        if (!containerRef.current || !filterRef.current || !textRef.current) return;
        const containerRect = containerRef.current.getBoundingClientRect();
        const pos = element.getBoundingClientRect();

        const styles = {
            left: `${pos.x - containerRect.x}px`,
            top: `${pos.y - containerRect.y}px`,
            width: `${pos.width}px`,
            height: `${pos.height}px`
        };
        Object.assign(filterRef.current.style, styles);
        Object.assign(textRef.current.style, styles);
        textRef.current.innerText = element.innerText;
    };

    const handleClick = (e: NavEvent, index: number) => {
        e.preventDefault();
        suppressScrollSpyRef.current = true;
        if (suppressTimeoutRef.current) {
            window.clearTimeout(suppressTimeoutRef.current);
        }
        suppressTimeoutRef.current = window.setTimeout(() => {
            suppressScrollSpyRef.current = false;
        }, 1200);
        const href = items[index].href;
        const targetId = href.replace(/.*\#/, "");
        const elem = document.getElementById(targetId);

        // Perform smooth scroll as in Header
        if (elem) {
            window.scrollTo({
                top: elem.offsetTop,
                behavior: "smooth",
            });
        } else if (href === "#") {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }

        const liEl = (e.currentTarget as HTMLElement).parentElement;
        if (activeIndex === index || !liEl) return;

        setActiveIndex(index);
        updateEffectPosition(liEl);

        const currentFilter = filterRef.current;
        const currentText = textRef.current;

        if (currentFilter) {
            const particles = currentFilter.querySelectorAll('.particle');
            particles.forEach(p => currentFilter.removeChild(p));
        }

        if (currentText) {
            currentText.classList.remove('active');

            void currentText.offsetWidth;
            currentText.classList.add('active');
        }

        if (currentFilter) {
            makeParticles(
                currentFilter,
                particleDistances,
                particleR,
                animationTime,
                timeVariance,
                particleCount,
                colors
            );
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLElement>, index: number) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick(e, index);
        }
    };

    useEffect(() => {
        if (!navRef.current || !containerRef.current) return;
        const activeLi = navRef.current.querySelectorAll('li')[activeIndex];
        if (activeLi) {
            updateEffectPosition(activeLi as HTMLElement);
            textRef.current?.classList.add('active');
        }

        const resizeObserver = new ResizeObserver(() => {
            const currentActiveLi = navRef.current?.querySelectorAll('li')[activeIndex];
            if (currentActiveLi) {
                updateEffectPosition(currentActiveLi as HTMLElement);
            }
        });

        resizeObserver.observe(containerRef.current);
        return () => resizeObserver.disconnect();
    }, [activeIndex]);

    useEffect(() => {
        let ticking = false;
        const handleScrollSpy = () => {
            if (suppressScrollSpyRef.current) return;
            
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollPosition = window.scrollY + window.innerHeight / 3;
                    let newActiveIndex = -1;
                    
                    for (let i = items.length - 1; i >= 0; i--) {
                        const targetId = items[i].href.replace(/.*\#/, "");
                        if (!targetId) continue;
                        const elem = document.getElementById(targetId);
                        if (elem) {
                            const top = elem.offsetTop;
                            if (scrollPosition >= top) {
                                newActiveIndex = i;
                                break;
                            }
                        }
                    }
                    if (newActiveIndex === -1 && items.length > 0) newActiveIndex = 0;
                    
                    setActiveIndex(prev => prev !== newActiveIndex ? newActiveIndex : prev);
                    ticking = false;
                });
                ticking = true;
            }
        };

        // Throttle and listen
        window.addEventListener('scroll', handleScrollSpy, { passive: true });
        handleScrollSpy();
        return () => {
            window.removeEventListener('scroll', handleScrollSpy);
            if (suppressTimeoutRef.current) {
                window.clearTimeout(suppressTimeoutRef.current);
            }
        };
    }, [items]);

    return (
        <>
            <svg style={{ visibility: 'hidden', position: 'absolute' }} width="0" height="0" xmlns="http://www.w3.org/2000/svg" version="1.1">
                <defs>
                    <filter id="goo">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
                        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
                        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                </defs>
            </svg>
            <div className="gooey-nav-container" ref={containerRef}>
                <nav>
                    <ul ref={navRef}>
                        {items.map((item, index) => {
                            const isContact = item.label.toLowerCase() === 'contact me';
                            
                            return (
                                <li key={index} className={activeIndex === index ? 'active' : ''}>
                                    {isContact ? (
                                        <ShimmerButton
                                            onClick={(e: MouseEvent<HTMLElement>) => handleClick(e, index)}
                                            className="!h-10 px-6 py-2 m-1"
                                        >
                                            {item.label}
                                        </ShimmerButton>
                                    ) : (
                                        <a
                                            href={item.href}
                                            onClick={e => handleClick(e, index)}
                                            onKeyDown={e => handleKeyDown(e, index)}
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                {/* Goo filter only on the blob/particle layer, NOT the text */}
                <div className="gooey-blob-layer">
                    <span className="effect filter" ref={filterRef} />
                </div>
                <span className="effect text" ref={textRef} />
            </div>
        </>
    );
};

export default GooeyNav;
