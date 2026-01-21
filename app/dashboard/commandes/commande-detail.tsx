import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Image, Chip } from "@heroui/react";
import moment from "moment";
import { formatPrice, getStatusColor, getStatusText } from "@config/global-vars";

interface CommandeDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: any | null;
}

export default function CommandeDetail({ isOpen, onClose, order }: CommandeDetailModalProps) {
    if (!order) return null;

    const subtotal = order.line_items?.reduce((acc: number, item: any) => acc + Number(item.total), 0) || 0;

    return (
        <Modal size="5xl" isOpen={isOpen} onClose={onClose}>
            <ModalContent>
                <ModalHeader>
                    <h3 className="text-xl font-semibold">Détails de la commande #{order.id.toString().padStart(5, '0')}</h3>
                </ModalHeader>
                <ModalBody>
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-40">
                            <div>
                                <h4 className="font-bold mb-2 text-primary text-[18px]">Informations client</h4>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Nom:</div>
                                    <div className="font-normal">{order.billing?.last_name || '-'}</div>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Prénom:</div>
                                    <div className="font-normal">{order.billing?.first_name || '-'}</div>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Date de commande:</div>
                                    <div className="font-normal">{moment(order.date_created).format('DD MMMM YYYY HH:mm')}</div>
                                </div>

                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Statut:</div>
                                    <div className="font-normal">
                                        <Chip size="sm" color={(getStatusColor(order.status) === 'info' ? 'secondary' : getStatusColor(order.status)) as any} variant="flat">
                                            {getStatusText(order.status)}
                                        </Chip>
                                    </div>
                                </div>

                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Email:</div>
                                    <div className="font-normal">{order.billing?.email || '-'}</div>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Tel:</div>
                                    <div className="font-normal">{order.billing?.phone || '-'}</div>
                                </div>
                                {order.customer_note && (
                                    <div className="flex justify-between mb-2">
                                        <div className="font-semibold">Note:</div>
                                        <div className="font-normal">{order.customer_note}</div>
                                    </div>
                                )}
                            </div>
                            <div>
                                <h4 className="font-bold mb-2 text-primary text-[18px]">Informations livraison</h4>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Adresse:</div>
                                    <div className="font-normal text-right">
                                        {order.shipping?.address_1 || order.billing?.address_1 || '-'}
                                        {order.shipping?.address_2 && `, ${order.shipping.address_2}`}
                                    </div>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Ville:</div>
                                    <div className="font-normal">{order.shipping?.city || order.billing?.city || '-'}</div>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Code postal:</div>
                                    <div className="font-normal">{order.shipping?.postcode || order.billing?.postcode || '-'}</div>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Pays:</div>
                                    <div className="font-normal">{order.shipping?.country || order.billing?.country || '-'}</div>
                                </div>
                            </div>
                        </div>

                        {/* Liste des produits */}
                        <div>
                            <h4 className="font-bold mb-2 text-primary text-[18px]">Produits commandés</h4>
                            <div className="space-y-3">
                                {order.line_items?.map((item: any) => (
                                    <div key={item.id} className="flex items-center gap-4 p-2">
                                        <Image
                                            src={item.image?.src}
                                            alt={item.name}
                                            className="w-16 h-16 object-cover rounded"
                                        />
                                        <div className="flex-1">
                                            <p className="font-medium">{item.name}</p>
                                            <p className="text-sm text-gray-600">
                                                {formatPrice(item.price)} x {item.quantity}
                                            </p>
                                        </div>
                                        <p className="font-medium">
                                            {formatPrice(item.total)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Résumé */}
                        <div className="pt-14">
                            <div className="flex justify-between mb-2">
                                <span>Sous-total</span>
                                <span>{formatPrice(subtotal.toString())}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span>Frais de livraison</span>
                                <span>{formatPrice(order.shipping_total || '0')}</span>
                            </div>
                            {Number(order.discount_total) > 0 && (
                                <div className="flex justify-between mb-2 text-success">
                                    <span>Réduction</span>
                                    <span>-{formatPrice(order.discount_total)}</span>
                                </div>
                            )}
                            <div className="flex justify-between font-medium text-lg mt-10">
                                <span>Total</span>
                                <span>{formatPrice(order.total)} {order.currency_symbol}</span>
                            </div>
                        </div>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" variant="light" onPress={onClose}>
                        Fermer
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
}