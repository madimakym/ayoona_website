'use client';
import React from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Image } from '@heroui/react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCart } from "@lib/contexts/cart-context";

interface CartModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CartModal({ isOpen, onClose }: CartModalProps) {
    const router = useRouter();
    const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XOF',
            minimumFractionDigits: 0,
        }).format(price).replace('XOF', 'FCFA');
    };

    const handleCheckout = () => {
        onClose();
        router.push('/checkout');
    };

    if (items.length === 0) {
        return (
            <Modal isOpen={isOpen} onClose={onClose} size="3xl">
                <ModalContent>
                    <ModalHeader className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                            <span>Panier</span>
                        </div>
                    </ModalHeader>
                    <ModalBody>
                        <div className="max-w-4xl mx-auto py-14">
                            <div className='text-center mt-0'>
                                <ShoppingBag className="w-10 h-10 mx-auto text-gray-300 mb-6" />
                                <h1 className="text-2xl font-bold text-gray-900 mb-4">Votre panier est vide</h1>
                                <p className="text-gray-600 mb-8">Découvrez nos produits et ajoutez-les à votre panier</p>
                                <Button onPress={onClose} color="primary" size="lg" className="bg-secondary">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Continuer mes achats
                                </Button>
                            </div>
                        </div>
                    </ModalBody>
                </ModalContent>
            </Modal>
        );
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="3xl" scrollBehavior="inside">
            <ModalContent>
                <ModalHeader className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <ShoppingBag className="w-5 h-5" />
                            <span>Panier ({totalItems} article{totalItems > 1 ? 's' : ''})</span>
                        </div>
                        <Button
                            size="sm"
                            variant="light"
                            color="danger"
                            onPress={clearCart}
                            className="text-xs"
                        >
                            Vider le panier
                        </Button>
                    </div>
                </ModalHeader>
                <ModalBody>
                    <div className="space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="flex items-center gap-4 p-4 border-b border-gray-200">
                                <div className="w-16 h-16 rounded-lg  flex-shrink-0">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={64}
                                        height={64}
                                        className="object-contain"
                                    />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-sm truncate">{item.name}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="font-bold text-gray-900">
                                            {formatPrice(item.price)}
                                        </span>
                                        {item.originalPrice && item.originalPrice > item.price && (
                                            <span className="text-xs text-gray-500 line-through">
                                                {formatPrice(item.originalPrice)}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button
                                        size="sm"
                                        variant="light"
                                        isIconOnly
                                        onPress={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="min-w-8 h-8"
                                    >
                                        <Minus className="w-3 h-3" />
                                    </Button>

                                    <span className="w-8 text-center text-sm font-medium">
                                        {item.quantity}
                                    </span>

                                    <Button
                                        size="sm"
                                        variant="light"
                                        isIconOnly
                                        onPress={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="min-w-8 h-8"
                                    >
                                        <Plus className="w-3 h-3" />
                                    </Button>
                                </div>

                                <Button
                                    size="sm"
                                    variant="light"
                                    color="danger"
                                    isIconOnly
                                    onPress={() => removeFromCart(item.id)}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        ))}
                    </div>

                    <div className=" pt-4 mt-4">
                        <div className="flex justify-between items-center text-lg font-bold">
                            <span>Total:</span>
                            <span>{formatPrice(totalPrice)}</span>
                        </div>
                    </div>
                </ModalBody>
                <ModalFooter className="flex gap-2">
                    <Button color="default" variant="light" onPress={onClose}>
                        Continuer mes achats
                    </Button>
                    <Button color="primary" onPress={handleCheckout} className="bg-secondary">
                        Procéder au paiement
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
}