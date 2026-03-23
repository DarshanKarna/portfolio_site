"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { type ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

export default function ParticleBackground() {
    const [init, setInit] = useState(false);

    // this should be run only once per application lifetime
    useEffect(() => {
        initParticlesEngine(async (engine) => {
            // you can initiate the tsParticles instance (engine) here, adding custom shapes or presets
            // this loads the tsparticles package bundle, it's the easiest method for getting everything ready
            // starting from v2 you can add only the features you need reducing the bundle size
            //await loadAll(engine);
            //await loadFull(engine);
            await loadSlim(engine); // Use slim for optimal performance
            //await loadBasic(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const options: ISourceOptions = {
        fullScreen: {
            enable: true,
            zIndex: -1
        },
        fpsLimit: 120,
        pauseOnBlur: true, // Pauses on tab switch
        interactivity: {
            detectsOn: "window", // Tracks mouse even if canvas is behind UI
            events: {
                onHover: {
                    enable: true,
                    mode: "repulse",
                },
            },
            modes: {
                repulse: {
                    distance: 100,
                    duration: 0.4,
                },
                grab: {
                    distance: 150,
                    links: { opacity: 0.5 },
                },
            },
        },
        particles: {
            color: { value: "#7C3AED" },
            links: {
                color: "#F43F5E",
                distance: 150,
                enable: true,
                opacity: 0.3,
                width: 1.5,
            },
            move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: false,
                speed: 1,
                straight: false,
            },
            number: {
                density: { enable: true },
                value: 80,
            },
            opacity: { value: 0.4 },
            shape: { type: "circle" },
            size: { value: { min: 2, max: 4 } },
        },
        detectRetina: true,
    };

    if (init) {
        return (
            <Particles
                id="tsparticles"
                options={options}
                className="pointer-events-none" // Ensures canvas itself doesn't block clicks
            />
        );
    }

    return null;
}
