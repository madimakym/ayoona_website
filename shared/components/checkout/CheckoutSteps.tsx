'use client';
import React from 'react';
import { CheckCircle } from 'lucide-react';

interface CheckoutStepsProps {
    currentStep: number;
}

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
    const steps = [
        { id: 1, title: 'Panier', description: 'Vérification des articles' },
        { id: 2, title: 'Livraison', description: 'Informations de livraison' },
        { id: 3, title: 'Paiement', description: 'Mode de paiement' },
        { id: 4, title: 'Confirmation', description: 'Validation de la commande' }
    ];

    return (
        <div className="w-full my-10">
            <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        <div className="flex flex-col items-center">
                            <div className={`
                                w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm
                                ${currentStep > step.id 
                                    ? 'bg-green-500 text-white' 
                                    : currentStep === step.id 
                                        ? 'bg-secondary text-white' 
                                        : 'bg-gray-200 text-gray-600'
                                }
                            `}>
                                {currentStep > step.id ? (
                                    <CheckCircle className="w-6 h-6" />
                                ) : (
                                    step.id
                                )}
                            </div>
                            <div className="mt-2 text-center">
                                <p className={`text-sm font-medium ${
                                    currentStep >= step.id ? 'text-gray-900' : 'text-gray-500'
                                }`}>
                                    {step.title}
                                </p>
                                <p className="text-xs text-gray-500">{step.description}</p>
                            </div>
                        </div>
                        {index < steps.length - 1 && (
                            <div className={`flex-1 h-0.5 mx-4 ${
                                currentStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                            }`} />
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
}