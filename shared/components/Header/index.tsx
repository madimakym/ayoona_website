"use client";
import { Heart, Search, Menu, X } from "lucide-react";
import { Avatar } from "@heroui/react";
import Link from "next/link";
import Image from "next/image";
import { API_ROOT } from "@config/global-vars";
import { useSelector } from "react-redux";
import { Category } from "@lib/api/categorie-service";
import { useState } from "react";
import { useUser } from "@lib/contexts/user-context";
import { CartIcon } from "@components/cart/CartIcon";
import MegaMenu from "./MegaMenu";
import SearchModal from "./SearchModal";

export default function Header({ initialCategories }: { initialCategories: Category[] }) {
    const [categories] = useState(initialCategories);
    const { user } = useUser();
    const { isLogout } = useSelector((state: any) => state.auth);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm">
            {/* Top bar */}
            <div className="bg-black py-2 border-b border-gray-200 hidden md:block">
                <div className="container mx-auto px-4 flex justify-between items-center text-sm text-white">
                    <div className="flex items-center space-x-4">
                        <span className="hidden lg:inline">(+221) 33 843 01 74 | 77 120 05 96</span>
                        <span className="hidden lg:inline">infos@dpsmarketsn.com</span>
                    </div>
                    <p className="text-xs lg:text-sm font-semibold">GROSSISTE ALIMENTAIRE POUR PROFESSIONNELS</p>
                </div>
            </div>

            {/* Main header */}
            <div className="container mx-auto py-3 sm:py-4 px-4">
                <div className="flex items-center justify-between gap-2 sm:gap-4">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="block">
                            <Image src="/img/logo.png" alt="Logo" width={100} height={100} className="w-20 sm:w-20 lg:w-44" priority />
                        </Link>
                    </div>

                    {/* Search bar - Hidden on mobile */}
                    <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
                        <div className="relative w-full">
                            <button
                                onClick={() => setIsSearchModalOpen(true)}
                                className="w-full px-4 py-2 pr-12 border border-gray-300 rounded-[20px] text-left text-gray-500 hover:border-primary focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent transition-colors"
                            >
                                Rechercher
                            </button>
                            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-[20px] pointer-events-none">
                                <Search className="w-4 h-4" />
                            </div>
                        </div>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        {/* Search icon - Mobile only */}
                        <button
                            onClick={() => setIsSearchModalOpen(true)}
                            className="lg:hidden p-2 text-gray-700 hover:text-primary"
                        >
                            <Search className="w-5 h-5" />
                        </button>

                        {/* User profile - Hidden on small mobile */}
                        <div className="hidden sm:flex items-center space-x-1 text-sm cursor-pointer">
                            {!isLogout && user ? (
                                <Link href="/dashboard/profil">
                                    <div className="flex items-center space-x-1">
                                        <Avatar src={user?.avatar} size="sm" />
                                        <div className="hidden lg:block">
                                            <div className="text-gray-600 text-[12px]">Bonjour, </div>
                                            <span className="text-black font-semibold text-[14px]">{user?.first_name} {user?.last_name}</span>
                                        </div>
                                    </div>
                                </Link>
                            ) : (
                                <Link href="/auth/login" className="text-black font-semibold text-xs lg:text-sm">Se connecter</Link>
                            )}
                        </div>

                        {/* Cart and wishlist icons */}
                        <div className="flex items-center gap-2 sm:gap-4 cursor-pointer">
                            <CartIcon />
                            <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 hidden sm:block" />
                        </div>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 text-gray-700 hover:text-primary"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:block mt-4 border-t border-gray-200 pt-4">
                    <div className="flex items-center space-x-8">
                        <MegaMenu label="Toutes les catégories" categories={categories} />
                        {categories.slice(0, 4).map((category): any => (
                            <Link
                                key={category.id}
                                href={`/${category.slug}`}
                                className="text-black hover:text-primary font-medium text-[16px]"
                            >{category.name}</Link>
                        ))}
                        <Link
                            href="/posts"
                            className="text-black hover:text-primary font-medium text-[16px]"
                        >Blog</Link>

                        <Link
                            href="/contact"
                            className="text-black hover:text-primary font-medium text-[16px]"
                        >Contacts</Link>

                        <Link
                            href="/about"
                            className="text-black hover:text-primary font-medium text-[16px]"
                        >Qui somme-nous</Link>
                    </div>
                </nav>
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-white border-t border-gray-200">
                    <nav className="max-w-7xl mx-auto px-4 py-4">
                        <div className="flex flex-col space-y-4">
                            {/* User info on mobile */}
                            {!isLogout && user ? (
                                <Link
                                    href="/dashboard/profil"
                                    className="flex items-center space-x-2 py-2 border-b border-gray-100"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <Avatar src={user?.avatar ? `${API_ROOT}/uploads/${user?.avatar}` : `${API_ROOT}/uploads/default-avatar.png`} size="sm" />
                                    <div>
                                        <div className="text-gray-600 text-xs">Bonjour,</div>
                                        <span className="text-black font-semibold text-sm">{user.first_name} {user.last_name}</span>
                                    </div>
                                </Link>
                            ) : (
                                <Link
                                    href="/auth/login"
                                    className="text-black font-semibold py-2 border-b border-gray-100"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Se connecter
                                </Link>
                            )}

                            {/* Categories */}
                            <div className="border-b border-gray-100 pb-4">
                                <p className="text-xs text-gray-500 uppercase font-semibold mb-2">Catégories</p>
                                {categories.slice(0, 6).map((category) => (
                                    <Link
                                        key={category.id}
                                        href={`/${category.slug}`}
                                        className="block text-black hover:text-primary font-medium py-2 text-sm"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >{category.name}</Link>
                                ))}
                            </div>

                            {/* Pages */}
                            <div>
                                <Link
                                    href="/posts"
                                    className="block text-black hover:text-primary font-medium py-2 text-sm"
                                >Blog</Link>
                                <Link
                                    href="/contact"
                                    className="block text-black hover:text-primary font-medium py-2 text-sm"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >Contacts</Link>
                                <Link
                                    href="/about"
                                    className="block text-black hover:text-primary font-medium py-2 text-sm"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >Qui somme-nous</Link>
                                {/* {!user && (
                                    <Link
                                        href="/auth/vendor"
                                        className="block text-primary font-semibold py-2 text-sm"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >Commencer à vendre</Link>
                                )} */}
                            </div>
                        </div>
                    </nav>
                </div>
            )}

            {/* Modal de recherche */}
            <SearchModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
            />
        </header>
    );
}