'use client';
import React from 'react';
import { Card, CardBody, Button } from '@heroui/react';
import { CheckCircle, Package, Truck, Home } from 'lucide-react';
import Link from 'next/link';

export default function OrderConfirmationPage() {
    // Dans une vraie application, ces données viendraient de l'URL ou d'un state
    const orderNumber = "CMD-" + Date.now().toString().slice(-6);
    const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('fr-FR');

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-2xl mx-auto px-4">
                <Card className="text-center py-12">
                    <CardBody className="space-y-6">
                        {/* Icône de succès */}
                        <div className="flex justify-center">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-12 h-12 text-green-600" />
                            </div>
                        </div>

                        {/* Message de confirmation */}
                        <div className="space-y-2">
                            <h1 className="text-3xl font-bold text-gray-900">Commande confirmée !</h1>
                            <p className="text-lg text-gray-600">
                                Merci pour votre achat. Votre commande a été enregistrée avec succès.
                            </p>
                        </div>

                        {/* Numéro de commande */}
                        <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-sm text-gray-500 mb-1">Numéro de commande</p>
                            <p className="text-xl font-bold text-gray-900">{orderNumber}</p>
                        </div>

                        {/* Timeline de livraison */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Suivi de votre commande</h3>
                            <div className="flex justify-center">
                                <div className="flex items-center space-x-4">
                                    <div className="flex flex-col items-center">
                                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                                            <CheckCircle className="w-6 h-6 text-white" />
                                        </div>
                                        <p className="text-xs text-gray-600 mt-2">Confirmée</p>
                                    </div>
                                    <div className="w-12 h-0.5 bg-gray-300"></div>
                                    <div className="flex flex-col items-center">
                                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                                            <Package className="w-6 h-6 text-gray-600" />
                                        </div>
                                        <p className="text-xs text-gray-600 mt-2">Préparation</p>
                                    </div>
                                    <div className="w-12 h-0.5 bg-gray-300"></div>
                                    <div className="flex flex-col items-center">
                                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                                            <Truck className="w-6 h-6 text-gray-600" />
                                        </div>
                                        <p className="text-xs text-gray-600 mt-2">Expédition</p>
                                    </div>
                                    <div className="w-12 h-0.5 bg-gray-300"></div>
                                    <div className="flex flex-col items-center">
                                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                                            <Home className="w-6 h-6 text-gray-600" />
                                        </div>
                                        <p className="text-xs text-gray-600 mt-2">Livrée</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Date de livraison estimée */}
                        <div className="bg-blue-50 rounded-lg p-4">
                            <p className="text-sm text-blue-600 mb-1">Livraison estimée</p>
                            <p className="text-lg font-semibold text-blue-900">{estimatedDelivery}</p>
                        </div>

                        {/* Informations importantes */}
                        <div className="text-left bg-gray-50 rounded-lg p-4 space-y-2">
                            <h4 className="font-semibold text-gray-900">Que se passe-t-il maintenant ?</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• Vous recevrez un email de confirmation sous peu</li>
                                <li>• Nous préparerons votre commande dans les prochaines heures</li>
                                <li>• Vous serez notifié par SMS lors de l'expédition</li>
                                <li>• Un suivi de livraison vous sera envoyé</li>
                            </ul>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <Link href="/" className="flex-1">
                                <Button 
                                    variant="bordered" 
                                    className="w-full"
                                    size="lg"
                                >
                                    Continuer mes achats
                                </Button>
                            </Link>
                            <Link href="/dashboard/commandes" className="flex-1">
                                <Button 
                                    color="primary" 
                                    className="w-full bg-secondary"
                                    size="lg"
                                >
                                    Mes commandes
                                </Button>
                            </Link>
                        </div>

                        {/* Support */}
                        <div className="pt-6 border-t">
                            <p className="text-sm text-gray-500">
                                Besoin d'aide ? Contactez notre service client au{' '}
                                <span className="font-semibold">(+221) 77 433 51 34</span>
                            </p>
                        </div>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
}