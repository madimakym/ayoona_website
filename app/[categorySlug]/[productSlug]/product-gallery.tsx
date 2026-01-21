'use client'
import { useState } from "react";
import Image from "next/image";

interface ProductImage {
    id: number;
    src: string;
    name: string;
    alt: string;
    thumbnail?: string;
}

interface ProductGalleryProps {
    images: ProductImage[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [imgFade, setImgFade] = useState(false);

    const productImages = images && images.length > 0 ? images : [];
    const totalImages = productImages.length;
    const currentImage = productImages[activeImageIndex];

    const handleGalleryClick = (idx: number) => {
        setImgFade(true);
        setTimeout(() => {
            setActiveImageIndex(idx);
            setImgFade(false);
        }, 200);
    };

    if (totalImages === 0) {
        return (
            <div className="w-full h-[400px] md:h-[600px] flex items-center justify-center bg-gray-100 rounded-2xl">
                <p className="text-gray-400">Aucune image disponible</p>
            </div>
        );
    }

    return (
        <div className="blc-left w-full h-90 md:h-[690px] flex flex-col items-center justify-center">
            <div className="w-full h-full relative mt-0 bg-white  border-gray-200 p-4">
                <div
                    className={`justify-center transition-opacity duration-300 ${imgFade ? "opacity-0" : "opacity-100"}`}
                >
                    <div className="relative w-full h-[400px] md:h-[550px]">
                        <Image
                            src={currentImage?.src || ''}
                            alt={currentImage?.alt || currentImage?.name || "Image produit"}
                            fill
                            className="object-contain rounded-2xl"
                            priority={activeImageIndex === 0}
                        />
                    </div>
                </div>
            </div>
            {/* Thumbnails - only show if more than 1 image */}
            {totalImages > 1 && (
                <div className="flex gap-3 mt-4 max-w-full">
                    {productImages.map((img, index) => (
                        <button
                            key={img.id}
                            className={`w-20 h-20 rounded-xl overflow-hidden border-2 ${activeImageIndex === index ? 'border-primary' : 'border-gray-200'
                                } flex-shrink-0 hover:border-primary`}
                            onClick={() => handleGalleryClick(index)}
                        >
                            <div
                                onClick={() => handleGalleryClick(index)}
                                className="w-20 h-20 bg-no-repeat bg-center"
                                style={{
                                    backgroundImage: `url(${img.src})`,
                                    backgroundSize: 'contain',
                                    backgroundPosition: 'center',
                                    transition: 'background-image 0.3s ease-in-out',
                                }}
                                aria-label={img.alt || img.name}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
