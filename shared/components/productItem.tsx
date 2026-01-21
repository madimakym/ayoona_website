"use client";
import Link from "next/link";
import Image from "next/image";
import { API_ROOT } from "../config/global-vars";
import { useCart } from "../lib/contexts/cart-context";
import { useNotification } from "../lib/contexts/notification-context";
import { useState } from "react";
import { RemoveFormatting, ShoppingCart, Trash } from "lucide-react";
import { FaStar } from "react-icons/fa";

type ProductItemProps = {
    itemKey: string | number;
    item: any;
};

export default function ProductItem({ itemKey, item }: ProductItemProps) {
    const { addToCart, isInCart } = useCart();
    const { showSuccess } = useNotification();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const cartItem = {
            id: item.id?.toString() || item.slug,
            name: item.name,
            price: item.price,
            image: item.image,
            slug: item.slug,
            category: item.category_name || item.category,
        };

        addToCart(cartItem);
        showSuccess("Produit ajouté au panier", "Succès");
    };

    // Get category slug for nested URL structure
    const categorySlug = item.categories && item.categories.length > 0
        ? item.categories[0].slug
        : 'produits';

    // Get all product images from the API response
    const productImages = item.images && Array.isArray(item.images) && item.images.length > 0
        ? item.images
        : item.image
            ? [{ src: `${API_ROOT}uploads/${item.image}` }]
            : [];

    // Get current image source
    const getCurrentImageSrc = () => {
        if (productImages.length === 0) return `${API_ROOT}uploads/placeholder.png`;

        const currentImage = productImages[currentImageIndex];
        if (typeof currentImage === 'string') {
            return currentImage;
        }
        return currentImage.src || `${API_ROOT}uploads/${item.image}`;
    };

    const handleMouseEnter = () => {
        if (productImages.length > 1) {
            setCurrentImageIndex(2);
        }
    };

    const handleMouseLeave = () => {
        setCurrentImageIndex(0);
    };

    return (
        <div key={itemKey} className="relative flex flex-col justify-between mb-6 sm:mb-8 md:mb-10" data-aos="zoom-in-up">
            <Link href={`/${categorySlug}/${item.slug}`}>
                <div
                    className="w-full h-55 mb-2 sm:mb-4 relative overflow-hidden group border border-gray-100 bg-white flex items-center justify-center"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <Image
                        src={getCurrentImageSrc()}
                        alt={item.name}
                        fill
                        className="object-contain transition-opacity duration-300"
                        key={currentImageIndex}
                    />
                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <div className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200">
                            <ShoppingCart className="w-4 h-4 text-black" onClick={handleAddToCart} />
                        </div>
                    </div>
                </div>
                <h3 className="font-medium mb-1 sm:mb-2 text-xs sm:text-sm line-clamp-2">{item.name}</h3>
                <div className="mb-2">
                    <span className="font-semibold text-sm sm:text-base">{item.price} CFA</span>
                </div>
                <div className="flex items-center justify-between gap-1 sm:gap-2 mb-2 sm:mb-3">
                    <div className="flex items-center gap-0.5">
                        <FaStar className="text-primary w-2 h-2 sm:w-3 sm:h-3" />
                        <FaStar className="text-primary w-2 h-2 sm:w-3 sm:h-3" />
                        <FaStar className="text-primary w-2 h-2 sm:w-3 sm:h-3" />
                        <FaStar className="text-primary w-2 h-2 sm:w-3 sm:h-3" />
                        <FaStar className="text-gray-300 w-2 h-2 sm:w-3 sm:h-3" />
                    </div>
                </div>
            </Link>
        </div>
    );
}