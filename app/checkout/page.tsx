'use client';
import React, { useEffect, useState } from 'react';
import {
    Card,
    CardBody,
    CardHeader,
    Input,
    Button,
    Divider,
    Select,
    SelectItem,
    Textarea,
    Image,
    Radio,
    RadioGroup,
    Form,
    Alert
} from '@heroui/react';
import { ArrowLeft, CreditCard, MapPin, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from "@lib/contexts/cart-context";
import { useUser } from "@lib/contexts/user-context";
import { useModal } from "@lib/contexts/modal-context";
import { CheckoutSteps } from "@components/checkout/CheckoutSteps";
import { API_ROOT } from "@config/global-vars";
import { getDepartments } from "@lib/api/departments-service";
import { Commune, Department } from "@shared-types/department-type";
import { useCreateOrderMutation } from "@lib/api/order-api";

export default function CheckoutPage() {
    const router = useRouter();
    const { items, totalPrice, clearCart } = useCart();
    const { user } = useUser();
    const { showSuccess } = useModal();
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [note, setNote] = useState("");
    const [paymentMethod, setPaymentMethod] = useState('CASH_ON_DELIVERY');
    const [departments, setDepartments] = useState<Department[]>([]);
    const [communes, setCommunes] = useState<Commune[]>([]);
    const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
    const [selectedCommune, setSelectedCommune] = useState<Commune | null>(null);
    const [createOrder] = useCreateOrderMutation();
    const [error, setError] = useState<string | null>(null);
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    useEffect(() => {
        if (user) {
            setFirstname(user.firstname || '');
            setLastname(user.lastname || '');
            setEmail(user.email || '');
            setPhone(user.phone || '');
        }
    }, [user]);

    useEffect(() => {
        const loadDepartments = async () => {
            try {
                const { data } = await getDepartments();
                setDepartments(data);
            } catch (error) {
                console.error('Erreur lors du chargement des départements:', error);
            }
        };

        loadDepartments();
    }, []);


    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XOF',
            minimumFractionDigits: 0,
        }).format(price).replace('XOF', 'FCFA');
    };

    const handleSubmitOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const cartItemsUpdated = items.map(({ id, quantity, price, name, image }) => ({
            product: parseInt(id),
            name,
            image,
            quantity,
            price: parseInt(price.toString()),
        }));


        var data = {
            customer_firstname: firstname,
            customer_lastname: lastname,
            customer_email: email,
            customer_phone: phone,
            note,
            payment_method: paymentMethod,
            shipping_address: address,
            shipping_department: selectedDepartment?.name,
            shipping_commune: selectedCommune?.name,
            orderItems: cartItemsUpdated,
            status: 'PENDING',
            total: totalPrice,
            delivery_fee: 0,
        };
        createOrder(data)
            .unwrap()
            .then(() => {
                setIsLoading(false);
                showSuccess(
                    "Commande créée avec succès !",
                    "Votre commande a été créée avec succès. Vous pouvez maintenant suivre son statut dans votre compte.",
                    () => {
                        clearCart();
                        router.push('/dashboard/commandes');
                    }
                );
            })
            .catch((error) => {
                setIsLoading(false);
                setError(error.data?.message || error.error);
                setIsError(true);
            });
    };

    const handleDepartmentChange = (departmentId: string) => {
        const department = departments.find(d => d.id.toString() === departmentId);
        setSelectedDepartment(department || null);
        setCommunes(department?.communes || []);
    };

    const handleCommuneChange = (communeId: string) => {
        const commune = communes.find(c => c.id.toString() === communeId);
        setSelectedCommune(commune || null);
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-4xl mx-auto px-4">
                    <Card className="text-center py-16">
                        <CardBody>
                            <h1 className="text-3xl font-bold text-gray-900 mb-4">Panier vide</h1>
                            <p className="text-gray-600 mb-8">Ajoutez des produits à votre panier avant de passer commande</p>
                            <Link href="/">
                                <Button color="primary" size="lg" className="bg-secondary">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Retour aux achats
                                </Button>
                            </Link>
                        </CardBody>
                    </Card>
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

                {/* Steps */}
                <CheckoutSteps currentStep={3} />
                <Form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        {/* Informations personnelles */}
                        <Card className='card'>
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <User className="w-6 h-6" />
                                    <h2 className="text-[16px] font-semibold">Informations personnelles</h2>
                                </div>
                            </CardHeader>
                            <CardBody className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="col-span-1 input-group">
                                        <label>Nom</label>
                                        <Input
                                            id="register-firstname"
                                            name="firstname"
                                            value={firstname}
                                            variant="bordered"
                                            isRequired
                                            type="text"
                                            onChange={(e) => setFirstname(e.target.value)}
                                            classNames={{ inputWrapper: "input-control" }}
                                            labelPlacement="outside"
                                        />
                                    </div>
                                    <div className="col-span-1">
                                        <label>Prénom</label>
                                        <Input
                                            id="register-lastname"
                                            name="lastname"
                                            value={lastname}
                                            variant="bordered"
                                            isRequired
                                            type="text"
                                            onChange={(e) => setLastname(e.target.value)}
                                            classNames={{ inputWrapper: "input-control" }}
                                            labelPlacement="outside"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                    <div className="col-span-1 input-group">
                                        <label>Email</label>
                                        <Input
                                            id="register-email"
                                            name="email"
                                            value={email}
                                            variant="bordered"
                                            isRequired
                                            type="email"
                                            onChange={(e) => setEmail(e.target.value)}
                                            classNames={{ inputWrapper: "input-control" }}
                                            labelPlacement="outside"
                                        />
                                    </div>
                                    <div className="col-span-1">
                                        <label>Téléphone</label>
                                        <Input
                                            id="register-phone"
                                            name="phone"
                                            value={phone}
                                            variant="bordered"
                                            type="telephone"
                                            isRequired
                                            onChange={(e) => setPhone(e.target.value)}
                                            classNames={{ inputWrapper: "input-control" }}
                                            labelPlacement="outside"
                                        />
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Adresse de livraison */}
                        <Card className='card'>
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-6 h-6" />
                                    <h2 className="text-[16px] font-semibold">Adresse de livraison</h2>
                                </div>
                            </CardHeader>
                            <CardBody className="space-y-4">
                                <div>
                                    <label>Adresse complète</label>
                                    <Input
                                        id="register-address"
                                        name="address"
                                        value={address}
                                        placeholder="Rue, quartier, numéro..."
                                        variant="bordered"
                                        isRequired
                                        type="text"
                                        onChange={(e) => setAddress(e.target.value)}
                                        classNames={{ inputWrapper: "input-control" }}
                                        labelPlacement="outside"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="mb-4">
                                        <label className="label">Sélectionner un département</label>
                                        <Select
                                            isRequired
                                            variant="bordered"
                                            classNames={{
                                                trigger: "shadow-[0px] rounded-lg border-gray-200 h-12 border-1 bg-white hover:bg-white focus-within:bg-white"
                                            }}
                                            labelPlacement="outside"
                                            placeholder="Sélectionner une catégorie"
                                            value={selectedDepartment?.id.toString()}
                                            onChange={(e) => handleDepartmentChange(e.target.value)}
                                        >
                                            {departments.map((department) => (
                                                <SelectItem
                                                    key={department.id.toString()}
                                                    textValue={department.name}
                                                >
                                                    {department.name}
                                                </SelectItem>
                                            ))}
                                        </Select>
                                    </div>

                                    <Select
                                        label="Commune"
                                        placeholder="Sélectionner une commune"
                                        value={selectedCommune?.id.toString()}
                                        isRequired
                                        className="mb-10"
                                        classNames={{
                                            trigger: "shadow-[0px] rounded-lg border-gray-200 h-12 border-1 bg-white hover:bg-white focus-within:bg-white"
                                        }}
                                        labelPlacement="outside"
                                        isDisabled={!selectedDepartment}
                                        onChange={(e) => handleCommuneChange(e.target.value)}
                                    >
                                        {communes.map((commune) => (
                                            <SelectItem
                                                key={commune.id.toString()}
                                                textValue={commune.name}
                                            >
                                                {commune.name}
                                            </SelectItem>
                                        ))}
                                    </Select>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Mode de paiement */}
                        <Card className='card'>
                            <CardHeader>
                                <div className="flex items-center gap-2">
                                    <CreditCard className="w-6 h-6" />
                                    <h2 className="text-[16px] font-semibold">Mode de paiement</h2>
                                </div>
                            </CardHeader>
                            <CardBody>
                                <RadioGroup value={paymentMethod}
                                    onValueChange={(value) => setPaymentMethod(value)}
                                >
                                    <Radio value="CASH_ON_DELIVERY">
                                        <div>
                                            <p className="font-medium ml-5">Paiement à la livraison</p>
                                            <p className="text-[12px] font-normal text-gray-500 ml-5">Payez en espèces lors de la réception</p>
                                        </div>
                                    </Radio>
                                    <Radio value="CARD">
                                        <div>
                                            <p className="font-medium ml-5">Paiement par carte </p>
                                            <p className="text-[12px] font-normal text-gray-500 ml-5">Paiement par virement</p>
                                        </div>
                                    </Radio>
                                    <Radio value="MOBILE_MONEY">
                                        <div>
                                            <p className="font-medium ml-5">Mobile Money</p>
                                            <p className="text-[12px] font-normal text-gray-500 ml-5">Orange Money, Wave, Free Money</p>
                                        </div>
                                    </Radio>
                                </RadioGroup>
                            </CardBody>
                        </Card>

                        {/* Notes supplémentaires */}
                        <Card className='card'>
                            <CardHeader>
                                <h2 className="text-[16px] font-semibold">Notes supplémentaires</h2>
                            </CardHeader>
                            <CardBody>
                                <Textarea
                                    placeholder="Instructions de livraison, commentaires..."
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                    minRows={4}
                                    classNames={{ inputWrapper: "input-control", input: "h-40" }}
                                />
                            </CardBody>
                        </Card>
                    </div>

                    {/* Récapitulatif de commande */}
                    <div className="lg:col-span-1">
                        <Card className="">
                            <CardHeader>
                                <h3 className="text-xl font-semibold">Récapitulatif</h3>
                            </CardHeader>
                            <CardBody className="space-y-4">
                                <div className="space-y-3">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                                <Image
                                                    src={`${API_ROOT}/uploads/${item.image}`}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium truncate">{item.name}</p>
                                                <p className="text-xs text-gray-500">Qté: {item.quantity}</p>
                                            </div>
                                            <div className="text-sm font-semibold">
                                                {formatPrice(item.price * item.quantity)}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Divider />

                                {/* Calculs */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Sous-total</span>
                                        <span>{formatPrice(totalPrice)}</span>
                                    </div>
                                    <Divider />
                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Total</span>
                                        <span>{formatPrice(totalPrice)}</span>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    color="primary"
                                    size="lg"
                                    className="w-full bg-secondary"
                                    isLoading={isLoading}
                                >
                                    {isLoading ? 'Traitement...' : 'Confirmer la commande'}
                                </Button>

                                <Link href="/cart" className="block">
                                    Retour au panier
                                </Link>
                            </CardBody>
                        </Card>

                        {(isError || error) && (
                            <div className="max-w-[500px] mx-auto mt-8">
                                <Alert
                                    color="danger"
                                    isVisible={isError || !!error}
                                    description={error || "Une erreur est survenue."}
                                    variant="faded"
                                    onClose={() => {
                                        setIsError(false);
                                        setError(null);
                                    }}
                                />
                            </div>
                        )}
                    </div>
                </Form>
            </div>
        </div>
    );
}