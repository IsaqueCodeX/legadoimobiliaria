import { useState, useEffect } from "react";

/**
 * Custom hook to track scroll position with performance optimization
 * Uses requestAnimationFrame for throttling and passive event listeners
 * 
 * @param threshold - Scroll position threshold in pixels (default: 50)
 * @returns boolean - true if scrolled past threshold
 */
export const useScrollPosition = (threshold: number = 50): boolean => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setScrolled(window.scrollY > threshold);
                    ticking = false;
                });
                ticking = true;
            }
        };

        // Initial check
        handleScroll();

        // Add passive listener for better performance
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, [threshold]);

    return scrolled;
};
