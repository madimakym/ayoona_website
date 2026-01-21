'use client';
import { useFetchMyOrdersQuery, useFetchMySalesQuery } from "@lib/api/order-api";
import * as React from "react";
import {
    Table,
    TableHeader,
    TableBody,
    TableColumn,
    TableRow,
    TableCell,
    Button,
    Chip,
    Spinner
} from "@heroui/react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Eye } from "lucide-react";
import { getStatusColor, getStatusText } from "@config/global-vars";
import { useState } from "react";
import CommandeDetail from "./commande-detail";


export default function CommandesRecues() {
    const { data: orders, isLoading, isError } = useFetchMySalesQuery({});

    const formatPrice = (price: string) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XOF',
            minimumFractionDigits: 0,
        }).format(Number(price)).replace('XOF', 'FCFA');
    };

    const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleViewOrder = (order: any) => {
        setSelectedOrder(order);
        setIsModalOpen(true);
    };

    if (isLoading) return <div className="flex justify-center p-8"><Spinner size="lg" /></div>;
    if (isError) return <div className="text-center text-danger p-8">Erreur lors du chargement des commandes</div>;

    return (
        <div className="">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold">Commandes recues</h1>
            </div>

            <Table
                aria-label="Liste des commandes"
                classNames={{
                    wrapper: "shadow-none border-1 border-default-100 rounded-[3px]",
                    th: "bg-default-100 text-default-600",
                    td: "py-3"
                }}
            >
                <TableHeader>
                    <TableColumn>N° Commande</TableColumn>
                    <TableColumn>Date</TableColumn>
                    <TableColumn>Total</TableColumn>
                    <TableColumn>Statut</TableColumn>
                    <TableColumn>Actions</TableColumn>
                </TableHeader>
                <TableBody emptyContent="Aucune commande trouvée">
                    {orders?.data.map((order: any) => (
                        <TableRow key={order.id}>
                            <TableCell>#{order.id.toString().padStart(5, '0')}</TableCell>
                            <TableCell>
                                {format(new Date(order.createdAt), 'dd MMM yyyy', { locale: fr })}
                            </TableCell>
                            <TableCell>{formatPrice(order.total)}</TableCell>
                            <TableCell>
                                <Chip
                                    size="sm"
                                    color={getStatusColor(order.status)}
                                    variant="flat"
                                >
                                    {getStatusText(order.status)}
                                </Chip>
                            </TableCell>
                            <TableCell>
                                <Button
                                    size="sm"
                                    variant="light"
                                    startContent={<Eye size={16} />}
                                    onPress={() => handleViewOrder(order)}
                                >
                                    Voir
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            <CommandeDetail
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                order={selectedOrder}
            />
        </div>
    );
}