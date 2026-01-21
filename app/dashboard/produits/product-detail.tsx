'use client';

import { Modal, ModalContent, ModalBody, Spinner } from "@heroui/react";
import { API_ROOT } from "@config/global-vars";
import { useFetchProductQuery } from "@lib/api/products-api";
import { useState } from "react";

interface ProductDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    productId?: number;
}

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};


export default function ProductDetailModal({ isOpen, onClose, productId }: ProductDetailModalProps) {
    const { data: product, isLoading } = useFetchProductQuery(productId || 0, {
        skip: !productId,
    });

    const [imgFade, setImgFade] = useState(false);
    const [currentImg, setCurrentImg] = useState(0);

    const galleryImages = product?.galleries?.map((g: { name: any; }) =>
        `${API_ROOT}/uploads/${g.name}`
    ) || [];


    const handleGalleryClick = (idx: number) => {
        setImgFade(true);
        setTimeout(() => {
            setCurrentImg(idx);
            setImgFade(false);
        }, 200);
    };


    if (!productId) return null;


    return (
        <Modal isOpen={isOpen} onClose={onClose} size="5xl">
            <ModalContent>
                <ModalBody className="p-6">
                    {isLoading && <Spinner />}
                    {
                        product && <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-6 md:gap-10">
                            <div className="blc-left w-full md:h-[570px] flex flex-col items-center justify-center">
                                <div
                                    className={`w-full h-full flex items-center rounded-2xl justify-center border-1 border-gray-100 transition-opacity duration-300 ${imgFade ? "opacity-0" : "opacity-100"}`}
                                    style={{
                                        backgroundImage: `url(${galleryImages[currentImg]})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                        backgroundRepeat: "no-repeat",
                                    }}>
                                </div>
                                <div className="flex gap-4 mt-4">
                                    {galleryImages.map((img: string | null | undefined, idx: number) => (
                                        <button
                                            key={img ?? idx}
                                            className={`w-16 h-16 rounded-xl overflow-hidden border-2 ${currentImg === idx ? 'border-primary-600' : 'border-transparent'}`}
                                            onClick={() => handleGalleryClick(idx)}
                                        > <img src={img ?? ""} alt="miniature" className="object-cover w-full h-full cursor-pointer" /></button>
                                    ))}
                                </div>
                            </div>
                            <div className="blc-right md:h-[500px]   relative">
                                <h1 className="text-[25px] font-bold mb-4">{product?.name}</h1>
                                <p className="text-gray-700 mb-6 mt-4 text-base md:text-lg">{product.description}</p>
                                <div className="text-2xl md:text-2xl font-semibold text-primary mb-8">{product.price} FCFA</div>
                                <div className="mt-2 flex justify-between"><div className="font-medium">Catégorie:</div><div className="font-normal text-gray-500"> {product.category.name}</div></div>
                                <div className="mt-2 flex justify-between"><span className="font-medium">Date d'ajout :</span><span className="font-normal text-gray-500"> {formatDate(product.createdAt)}</span></div>
                            </div>
                        </div>
                    }
                </ModalBody>
            </ModalContent>
        </Modal>
    );
}