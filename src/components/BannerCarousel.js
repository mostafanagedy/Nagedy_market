import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * BannerCarousel.tsx
 * A reusable, RTL-friendly promotional banner carousel with autoplay, controls, and dots.
 */
import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
/**
 * A responsive promotional carousel. It autoplays, pauses on hover, and supports RTL.
 * The overlay ensures readability on all images.
 */
export default function BannerCarousel({ slides, intervalMs = 4000 }) {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const [snapCount, setSnapCount] = React.useState(0);
    const hoverRef = React.useRef(null);
    const timerRef = React.useRef(null);
    /** Advances the carousel to the next slide. */
    const scrollNext = React.useCallback(() => {
        if (!emblaApi)
            return;
        emblaApi.scrollNext();
    }, [emblaApi]);
    /** Jumps to a given slide by index. */
    const scrollTo = React.useCallback((index) => {
        if (!emblaApi)
            return;
        emblaApi.scrollTo(index);
    }, [emblaApi]);
    /** Updates selected index and total snaps when carousel changes. */
    const onSelect = React.useCallback(() => {
        if (!emblaApi)
            return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);
    /** Initializes snap count once. */
    const onInit = React.useCallback(() => {
        if (!emblaApi)
            return;
        setSnapCount(emblaApi.scrollSnapList().length);
        onSelect();
    }, [emblaApi, onSelect]);
    /** Sets up Embla event listeners. */
    React.useEffect(() => {
        if (!emblaApi)
            return;
        emblaApi.on("init", onInit);
        emblaApi.on("reInit", onInit);
        emblaApi.on("select", onSelect);
        return () => {
            emblaApi.off("init", onInit);
            emblaApi.off("reInit", onInit);
            emblaApi.off("select", onSelect);
        };
    }, [emblaApi, onInit, onSelect]);
    /**
     * Simple autoplay implementation without external plugins:
     * - Runs every intervalMs
     * - Pauses when user hovers the carousel
     */
    React.useEffect(() => {
        const node = hoverRef.current;
        let isHover = false;
        const start = () => {
            stop();
            timerRef.current = window.setInterval(() => {
                if (!isHover)
                    scrollNext();
            }, intervalMs);
        };
        const stop = () => {
            if (timerRef.current !== null) {
                window.clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
        const onEnter = () => {
            isHover = true;
        };
        const onLeave = () => {
            isHover = false;
        };
        if (node) {
            node.addEventListener("mouseenter", onEnter);
            node.addEventListener("mouseleave", onLeave);
        }
        start();
        return () => {
            stop();
            if (node) {
                node.removeEventListener("mouseenter", onEnter);
                node.removeEventListener("mouseleave", onLeave);
            }
        };
    }, [scrollNext, intervalMs]);
    return (_jsxs("div", { ref: hoverRef, className: "relative mt-6 aspect-[16/6] w-full overflow-hidden rounded-xl ring-1 ring-white/15 bg-white/10", "aria-roledescription": "carousel", "aria-label": "\u0639\u0631\u0648\u0636 \u0645\u0645\u064A\u0632\u0629", children: [_jsx("div", { className: "size-full", ref: emblaRef, children: _jsx("div", { className: "flex h-full", children: slides.map((slide, idx) => (_jsxs("div", { className: "min-w-0 flex-[0_0_100%] relative h-full", role: "group", "aria-roledescription": "slide", "aria-label": `شريحة ${idx + 1} من ${slides.length}`, children: [_jsx("img", { src: slide.src, className: "object-cover size-full", alt: slide.title ?? `عرض ${idx + 1}` }), _jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" }), (slide.title || slide.subtitle || slide.cta) && (_jsxs("div", { className: "absolute inset-x-6 bottom-6 flex flex-col gap-2 text-white sm:inset-x-8 sm:bottom-8", children: [slide.title && (_jsx("h3", { className: "text-2xl font-extrabold sm:text-3xl drop-shadow", children: slide.title })), slide.subtitle && (_jsx("p", { className: "max-w-2xl text-sm text-white/85 sm:text-base drop-shadow", children: slide.subtitle })), slide.cta && (_jsx("div", { className: "pt-2", children: _jsx("a", { href: slide.cta.href, children: _jsx(Button, { variant: "outline", className: "bg-transparent text-white", children: slide.cta.label }) }) }))] }))] }, idx))) }) }), _jsxs("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-between px-2 sm:px-3", children: [_jsx(Button, { type: "button", variant: "outline", className: "pointer-events-auto bg-transparent size-8 sm:size-9 rounded-full border-white/50 text-white hover:bg-white/20", onClick: () => emblaApi?.scrollPrev(), "aria-label": "\u0627\u0644\u0633\u0627\u0628\u0642", children: _jsx(ChevronRight, { className: "size-4" }) }), _jsx(Button, { type: "button", variant: "outline", className: "pointer-events-auto bg-transparent size-8 sm:size-9 rounded-full border-white/50 text-white hover:bg-white/20", onClick: () => emblaApi?.scrollNext(), "aria-label": "\u0627\u0644\u062A\u0627\u0644\u064A", children: _jsx(ChevronLeft, { className: "size-4" }) })] }), snapCount > 1 && (_jsx("div", { className: "absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 sm:bottom-3", children: Array.from({ length: snapCount }).map((_, i) => {
                    const active = i === selectedIndex;
                    return (_jsx("button", { onClick: () => scrollTo(i), "aria-label": `الانتقال إلى الشريحة ${i + 1}`, className: `h-1.5 rounded-full transition-all ${active ? "w-6 bg-white" : "w-2.5 bg-white/50 hover:bg-white/70"}` }, i));
                }) }))] }));
}
