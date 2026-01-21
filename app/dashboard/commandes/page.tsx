'use client';
import { useFetchMyOrdersQuery, useLazyFetchOrderByIdQuery, useCancelOrderMutation } from "@lib/api/order-api";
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
    Spinner,
    Pagination, DropdownTrigger, Dropdown, DropdownMenu, DropdownItem,
    addToast,
} from "@heroui/react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { EllipsisVertical } from "lucide-react";
import { getStatusColor, getStatusText } from "@config/global-vars";

const mapStatusColor = (color: string): "primary" | "default" | "secondary" | "success" | "warning" | "danger" | undefined => {
    if (color === "info") return "primary";
    return color as "primary" | "default" | "secondary" | "success" | "warning" | "danger" | undefined;
};
import CommandeDetail from "./commande-detail";
import { useState } from "react";

const PER_PAGE = 10;

export default function OrdersPage() {
    const [page, setPage] = useState(1);
    const { data: orders, isLoading, isError } = useFetchMyOrdersQuery({ page, perPage: PER_PAGE });
    const [fetchOrderById] = useLazyFetchOrderByIdQuery();
    const [cancelOrder] = useCancelOrderMutation();

    const formatPrice = (price: string) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XOF',
            minimumFractionDigits: 0,
        }).format(Number(price)).replace('XOF', 'FCFA');
    };

    const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleViewOrder = async (orderId: number) => {
        try {
            const order = await fetchOrderById(orderId).unwrap();
            setSelectedOrder(order);
            setIsModalOpen(true);
        } catch (error) {
            addToast({ title: "Erreur", description: "Erreur lors du chargement de la commande", color: "danger" });
        }
    };

    const handleCancelOrder = async (orderId: number) => {
        try {
            await cancelOrder(orderId).unwrap();
            addToast({ title: "Succès", description: "Commande annulée avec succès", color: "success" });
        } catch (error) {
            addToast({ title: "Erreur", description: "Erreur lors de l'annulation de la commande", color: "danger" });
        }
    };

    if (isLoading) return <div className="flex justify-center p-8"><Spinner size="lg" /></div>;
    if (isError) return <div className="text-center text-danger p-8">Erreur lors du chargement des commandes</div>;

    return (
        <div className="">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold">Vos commandes</h1>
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
                    <TableColumn>N° COMMANDE</TableColumn>
                    <TableColumn>DATE</TableColumn>
                    <TableColumn>TOTAL</TableColumn>
                    <TableColumn>STATUT</TableColumn>
                    <TableColumn>ACTIONS</TableColumn>
                </TableHeader>
                <TableBody emptyContent="Aucune commande trouvée">
                    {orders?.map((order: any) => (
                        <TableRow key={order.id}>
                            <TableCell>#{order.id.toString().padStart(5, '0')}</TableCell>
                            <TableCell>
                                {format(new Date(order.date_created), 'dd MMM yyyy', { locale: fr })}
                            </TableCell>
                            <TableCell>{formatPrice(order.total)}</TableCell>
                            <TableCell>
                                <Chip
                                    size="sm"
                                    color={mapStatusColor(getStatusColor(order.status))}
                                    variant="flat"
                                >
                                    {getStatusText(order.status)}
                                </Chip>
                            </TableCell>
                            <TableCell>
                                <Dropdown>
                                    <DropdownTrigger>
                                        <Button isIconOnly size="sm" variant="light">
                                            <EllipsisVertical size={18} />
                                        </Button>
                                    </DropdownTrigger>
                                    <DropdownMenu>
                                        <DropdownItem
                                            key="view"
                                            onPress={() => handleViewOrder(order.id)}>
                                            Voir
                                        </DropdownItem>
                                        <DropdownItem
                                            key="cancel"
                                            className="text-danger"
                                            color="danger"
                                            isDisabled={order.status === 'cancelled'}
                                            onPress={() => handleCancelOrder(order.id)}>
                                            Annuler
                                        </DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {orders?.meta?.totalPages > 1 && (
                <div className="flex justify-center mt-6">
                    <Pagination
                        total={orders.meta.totalPages}
                        page={page}
                        onChange={setPage}
                        showControls
                        color="primary"
                    />
                </div>
            )}

            <CommandeDetail
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                order={selectedOrder}
            />
        </div>
    );
}