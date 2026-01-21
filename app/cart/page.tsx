'use client';
import React from 'react';
import { Button, Card, Image, Divider } from '@heroui/react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useCart } from "@lib/contexts/cart-context";
import { API_ROOT } from "@config/global-vars";

export default function CartPage() {
    const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XOF',
            minimumFractionDigits: 0,
        }).format(price).replace('XOF', 'FCFA');
    };

    const handleCheckout = () => {
        // TODO: Implémenter la logique de commande
        console.log('Procéder au checkout avec:', items);
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen py-12">
                <div className="max-w-4xl mx-auto px-4">
                    <div className='text-center mt-20'>
                        <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-6" />
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">Votre panier est vide</h1>
                        <p className="text-gray-600 mb-8">Découvrez nos produits et ajoutez-les à votre panier</p>
                        <Link href="/">
                            <Button color="primary" size="lg" className="bg-secondary">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Continuer mes achats
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4">
                <nav className="text-sm">
                    <ol className="flex items-center space-x-2">
                        <li><Link href="/" className="text-gray-500 hover:text-primary">Accueil</Link></li>
                        <li><span className="mx-2 text-gray-400">/</span></li>
                        <li><Link href="/cart" className="text-gray-500 hover:text-primary">Panier</Link></li>
                        <li><span className="mx-2 text-gray-400">/</span></li>
                        <li className="text-primary font-semibold">Finaliser ma commande</li>
                    </ol>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4 mt-10">
                        <div className="flex justify-between items-center">
                            <h4 className="text-[16px] font-semibold">Mon Panier ({totalItems} article{totalItems > 1 ? 's' : ''})</h4>
                            <Button
                                size="sm"
                                variant="light"
                                color="danger"
                                onPress={clearCart}
                            >
                                Vider le panier
                            </Button>
                        </div>

                        {items.map((item) => (
                            <Card key={item.id} className="p-4 card" >
                                <div className="flex items-center gap-6">
                                    <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                                        <Image
                                            src={`${API_ROOT}/uploads/${item.image}`}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                                        <div className="flex items-center gap-3 mb-4">
                                            <span className="text-xl font-bold text-gray-900">
                                                {formatPrice(item.price)}
                                            </span>
                                            {item.originalPrice && item.originalPrice > item.price && (
                                                <span className="text-sm text-gray-500 line-through">
                                                    {formatPrice(item.originalPrice)}
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Button
                                                    size="sm"
                                                    variant="bordered"
                                                    isIconOnly
                                                    className='min-w-8 h-8 border-black border-1'
                                                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </Button>

                                                <span className="w-12 text-center font-semibold">
                                                    {item.quantity}
                                                </span>

                                                <Button
                                                    size="sm"
                                                    variant="bordered"
                                                    isIconOnly
                                                    className='min-w-8 h-8 border-black border-1 hover:border-black'
                                                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-center relative">
                                        <div className="text-lg font-bold">
                                            {formatPrice(item.price * item.quantity)}
                                        </div>
                                        <Trash2
                                            onClick={() => removeFromCart(item.id)}
                                            className="w-4 h-4 mr-2 text-red-600 mt-12 absolute top-0 right-0 cursor-pointer"
                                        />
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Résumé de commande */}
                    <div className="lg:col-span-1">
                        <Card className="p-6 sticky top-6">
                            <h3 className="text-xl font-semibold mb-6">Résumé de commande</h3>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between">
                                    <span>Sous-total ({totalItems} article{totalItems > 1 ? 's' : ''})</span>
                                    <span>{formatPrice(totalPrice)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Livraison</span>
                                    <span className="text-green-600">Gratuite</span>
                                </div>
                                <Divider />
                                <div className="flex justify-between text-xl font-bold">
                                    <span>Total</span>
                                    <span>{formatPrice(totalPrice)}</span>
                                </div>
                            </div>

                            <Button
                                color="primary"
                                size="lg"
                                className="w-full bg-secondary"
                                onPress={handleCheckout}
                            >
                                Procéder au paiement
                            </Button>

                            <Link href="/" className="block mt-4">
                                <Button variant="light" className="w-full">
                                    Continuer mes achats
                                </Button>
                            </Link>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}