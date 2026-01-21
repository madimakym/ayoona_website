'use client';
import { useUser } from "@lib/contexts/user-context";
import { Heart, LogOut, MapPinHouse, ReceiptText, User, WalletCards } from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
    const { user, logout } = useUser();

    const menuItems = [
        {
            href: "/dashboard/profil",
            icon: User,
            label: "Votre profil"
        },
        {
            href: "/dashboard/commandes",
            icon: ReceiptText,
            label: "Vos commandes"
        },
        {
            href: "/dashboard/favoris",
            icon: Heart,
            label: "Vos favoris"
        },
        {
            href: "/dashboard/adresses",
            icon: MapPinHouse,
            label: "Adresses"
        },
        {
            href: "/dashboard/paiements",
            icon: WalletCards,
            label: "Vos moyens de paiement"
        }
    ];


    const menuItemsVendor = [
        {
            href: "/dashboard/profil",
            icon: User,
            label: "Votre profil"
        },
        {
            href: "/dashboard/produits",
            icon: ReceiptText,
            label: "Vos produits"
        },
        {
            href: "/dashboard/commandes-recues",
            icon: ReceiptText,
            label: "Commandes reçues"
        },
    ];

    return (
        <div className="col-span-1">
            <ul>
                {(user?.role === "customer" ? menuItems : user?.role === "vendor" ? menuItemsVendor : menuItems).map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                        <li key={index}>
                            <Link
                                href={item.href}
                                className="flex items-center gap-2 font-[600] text-[15px] py-[9px] px-2 rounded-md hover:bg-gray-200 hover:scale-[1.02] transition-all duration-300 ease-in-out"
                            >
                                <IconComponent className="w-5 h-5" />
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
                <li>
                    <button
                        onClick={() => logout()}
                        className="flex items-center gap-2 font-[600] text-[15px] py-[9px] px-2 rounded-md text-red-500 hover:bg-gray-200 hover:scale-[1.02] transition-all duration-300 ease-in-out w-full text-left cursor-pointer"
                    >
                        <LogOut className="w-5 h-5 " />
                        Se déconnecter
                    </button>
                </li>
            </ul>
        </div>
    );
}
