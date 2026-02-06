/**
 * Design Tokens
 * Centralized constants for consistent design across the application
 */

export const tokens = {
    spacing: {
        navbarHeight: 80,
        sectionPadding: 96,
        containerMaxWidth: 1400,
        mobileGutter: 24,
        desktopGutter: 48,
    },

    scroll: {
        navbarThreshold: 50,
        whatsappThreshold: 800,
        parallaxSpeed: 0.5,
    },

    animation: {
        duration: {
            fast: 200,
            normal: 300,
            slow: 500,
            verySlow: 800,
        },
        easing: {
            default: 'cubic-bezier(0.4, 0, 0.2, 1)',
            smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
            bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        },
    },

    breakpoints: {
        mobile: 390,
        tablet: 768,
        desktop: 1024,
        wide: 1400,
    },

    zIndex: {
        navbar: 50,
        whatsappButton: 50,
        modal: 100,
        toast: 1000,
    },
} as const;

// Type-safe exports
export type TokenSpacing = keyof typeof tokens.spacing;
export type TokenScroll = keyof typeof tokens.scroll;
export type TokenDuration = keyof typeof tokens.animation.duration;
export type TokenEasing = keyof typeof tokens.animation.easing;
