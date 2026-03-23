"use client";

import { useEffect, useState } from "react";
import DecryptedText from "@/components/ui/DecryptedText";

export default function Preloader({ children }: { children: React.ReactNode }) {
    const [isVisible, setIsVisible] = useState(true);
    const [shouldRenderPreloader, setShouldRenderPreloader] = useState(true);
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        // Wait 3 seconds for decryption to finish
        const hideTimer = setTimeout(() => {
            setIsVisible(false);
            setShowContent(true);
        }, 3000);

        // Wait another 800ms for the fade out transition to complete before unmounting
        const unmountTimer = setTimeout(() => {
            setShouldRenderPreloader(false);
        }, 3800);

        return () => {
            clearTimeout(hideTimer);
            clearTimeout(unmountTimer);
        };
    }, []);

    return (
        <>
            {shouldRenderPreloader && (
                <div
                    className={`fixed inset-0 z-[9999] flex flex-col justify-center items-center bg-background pointer-events-none transition-opacity ease-in-out ${isVisible ? "opacity-100" : "opacity-0"}`}
                    style={{ transitionDuration: '800ms' }}
                >
                    <div className="flex flex-col items-center gap-1">
                        <DecryptedText
                            text="welcome to my website"
                            speed={100}
                            maxIterations={30}
                            sequential={true}
                            animateOn="view"
                            className="text-primary text-sm md:text-base tracking-[0.2em] font-medium drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]"
                            encryptedClassName="text-primary/70 text-sm md:text-base tracking-[0.2em] font-medium"
                        />

                        <div className="mt-2">
                            <DecryptedText
                                text="Darshan Karna"
                                speed={100}
                                maxIterations={40}
                                sequential={true}
                                animateOn="view"
                                className="text-text-bright text-4xl md:text-6xl font-black tracking-tight drop-shadow-sm"
                                encryptedClassName="text-text-dim text-4xl md:text-6xl font-black tracking-tight"
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className={`transition-opacity duration-1000 ease-in-out ${showContent ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                {children}
            </div>
        </>
    );
}
