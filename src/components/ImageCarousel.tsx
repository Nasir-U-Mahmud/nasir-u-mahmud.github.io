'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageCarouselProps {
    images: { src: string; alt: string }[];
}

export default function ImageCarousel({ images }: ImageCarouselProps) {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + images.length) % images.length);
    };

    if (!images || images.length === 0) return null;

    return (
        <div className="max-w-4xl mx-auto my-8">
            <div className="relative overflow-hidden rounded-2xl bg-[var(--card-bg)] border border-[var(--border)] shadow-xl group">
                <div className="relative aspect-video w-full flex items-center justify-center bg-black/90">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0 w-full h-full"
                        >
                            <Image
                                src={images[current].src}
                                alt={images[current].alt}
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 100vw, 1024px"
                                priority={current === 0}
                            />
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-3 md:left-6 z-10 p-2 md:p-3 rounded-full bg-white/10 hover:bg-[var(--primary)] text-white backdrop-blur-md transition-all shadow-lg border border-white/20 opacity-0 group-hover:opacity-100 focus:opacity-100"
                        aria-label="Previous image"
                    >
                        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-3 md:right-6 z-10 p-2 md:p-3 rounded-full bg-white/10 hover:bg-[var(--primary)] text-white backdrop-blur-md transition-all shadow-lg border border-white/20 opacity-0 group-hover:opacity-100 focus:opacity-100"
                        aria-label="Next image"
                    >
                        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                    </button>
                </div>

                {/* Caption & Controls Panel */}
                <div className="p-4 md:p-6 bg-[var(--section-bg)] border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-center md:text-left">
                        <p className="text-[var(--primary)] font-mono text-[10px] sm:text-xs mb-1 tracking-wider">
                            IMAGE {current + 1} OF {images.length}
                        </p>
                        <p className="text-[var(--foreground)] font-medium text-sm md:text-base">
                            {images[current].alt}
                        </p>
                    </div>

                    {/* Dots indicator */}
                    <div className="flex justify-center gap-1.5 shrink-0">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrent(index)}
                                className={`h-1.5 md:h-2 rounded-full transition-all ${current === index ? 'w-6 bg-[var(--primary)]' : 'w-2 bg-[var(--muted)]/40 hover:bg-[var(--primary)]/60'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
