import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Image } from "@heroui/react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import moment from "moment";
import { formatPrice, getStatusColor, getStatusText } from "@config/global-vars";
import { API_ROOT } from "@config/global-vars";

interface CommandeDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: any | null;
}

export default function CommandeDetail({ isOpen, onClose, order }: CommandeDetailModalProps) {
    if (!order) return null;

    console.log("Order details:", order);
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
                                    <div className="font-normal">{order.customer_lastname}   </div>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Prénom:</div>
                                    <div className="font-normal">{order.customer_firstname}   </div>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Date de commande:</div>
                                    <div className="font-normal">{moment(order.created_at).format('DD MMMM YYYY HH:mm')}</div>
                                </div>

                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Statut: </div>
                                    <div className="font-normal"><span className={`font-medium ${getStatusColor(order.status)}`}>{getStatusText(order.status)}</span></div>
                                </div>

                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Email:</div>
                                    <div className="font-normal">{order.customer_email}</div>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Tel:</div>
                                    <div className="font-normal">{order.customer_phone}</div>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-bold mb-2 text-primary text-[18px]">Informations livraison</h4>
                                <div className="flex justify-between mb-2">
                                    <div className="font-semibold">Adresse:</div>
                                    <div className="font-normal">{order.shipping_commune} {order.shipping_department}, {order.shipping_address}</div>
                                </div>
                            </div>
                        </div>

                        {/* Liste des produits */}
                        <div>
                            <h4 className="font-bold mb-2 text-primary text-[18px]">Produits commandés</h4>
                            <div className="space-y-3">
                                {order.orderItems.map((item: any) => (
                                    <div key={item.id} className="flex items-center gap-4 p-2">
                                        <Image
                                            src={`${API_ROOT}/uploads/${item.image}`}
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
                                            {formatPrice((Number(item.price) * item.quantity).toString())}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Résumé */}
                        <div className="pt-14">
                            <div className="flex justify-between mb-2">
                                <span>Sous-total</span>
                                <span>{formatPrice(order.total)}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span>Frais de livraison</span>
                                <span>{formatPrice(order.delivery_fee)}</span>
                            </div>
                            <div className="flex justify-between font-medium text-lg mt-10">
                                <span>Total</span>
                                <span>{formatPrice((Number(order.total) + Number(order.delivery_fee)).toString())}</span>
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