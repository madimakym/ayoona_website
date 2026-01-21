'use client';
import React, { useState } from 'react';
import { Badge, Button } from '@heroui/react';
import { ShoppingBasket } from 'lucide-react';
import { useCart } from "@lib/contexts/cart-context";
import { CartModal } from './CartModal';

export function CartIcon() {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { totalItems } = useCart();

    return (
        <>
            <Button
                variant="light"
                isIconOnly
                onPress={() => setIsCartOpen(true)}
                className="relative"
            > 
                <Badge
                    content={totalItems}
                    color="danger"
                    size="sm"
                    isInvisible={totalItems === 0}
                    className="border-none"
                >
                    <ShoppingBasket className="w-5 h-5" />
                </Badge>
            </Button>

            <CartModal
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
            />
        </>
    );
}