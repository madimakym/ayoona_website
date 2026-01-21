'use client';

import { useUser } from "@lib/contexts/user-context";
import { Card, CardBody, CardFooter, Spinner, Divider, Button } from "@heroui/react";
import { Pencil } from "lucide-react";
import { UserBilling, UserShipping } from "@config/types/user";

interface AddressCardProps {
    title: string;
    address: UserBilling | UserShipping | null;
    type: 'billing' | 'shipping';
    onEdit?: () => void;
}

function AddressCard({ title, address, type, onEdit }: AddressCardProps) {
    const hasAddress = address && (address.address_1 || address.city);
    const fullName = address ? `${address.first_name} ${address.last_name}`.trim() : '';
    const email = type === 'billing' && address ? (address as UserBilling).email : null;

    return (
        <Card className="border-1 border-default-200 shadow-none">
            <CardBody className="p-5">
                <h3 className="font-semibold text-lg mb-4">{title}</h3>
                {hasAddress ? (
                    <div className="space-y-1 text-default-600">
                        {fullName && <p className="font-medium text-foreground">{fullName}</p>}
                        {address.address_1 && <p>{address.address_1}</p>}
                        {address.address_2 && <p>{address.address_2}</p>}
                        {(address.city || address.state) && (
                            <p>{[address.city, address.state].filter(Boolean).join(', ')}</p>
                        )}
                        {address.postcode && <p>{address.postcode}</p>}
                        {address.country && <p>{address.country}</p>}
                        {address.phone && <p className="mt-2">+221 {address.phone}</p>}
                        {email && <p className="text-primary">{email}</p>}
                    </div>
                ) : (
                    <p className="text-default-400">Aucune adresse enregistrée</p>
                )}
            </CardBody>
            <Divider />
            <CardFooter className="flex justify-between items-center px-5 py-3">
                <span className="text-sm text-default-500">
                    {type === 'billing' ? 'Adresse de facturation' : 'Adresse de livraison'}
                </span>
                <Button
                    isIconOnly
                    size="sm"
                    variant="light"
                    color="warning"
                    onPress={onEdit}
                >
                    <Pencil size={16} />
                </Button>
            </CardFooter>
        </Card>
    );
}

export default function Adresses() {
    const { user, isLoading } = useUser();

    if (isLoading) {
        return (
            <div className="flex justify-center p-8">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold">Vos adresses</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AddressCard
                    title="Adresse de facturation"
                    address={user?.billing || null}
                    type="billing"
                    onEdit={() => {}}
                />
                <AddressCard
                    title="Adresse de livraison"
                    address={user?.shipping || null}
                    type="shipping"
                    onEdit={() => {}}
                />
            </div>
        </div>
    );
}