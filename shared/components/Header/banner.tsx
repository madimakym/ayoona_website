"use client";
import { heroCarouselSlides } from "@/shared/config/carousel-data";
import HeroCarousel from "../HeroCarousel";

export default function Banner() {

    return (
        <div className="h-100">
            <HeroCarousel
                slides={heroCarouselSlides}
                autoPlayInterval={3000}
            />
        </div>
    );
}