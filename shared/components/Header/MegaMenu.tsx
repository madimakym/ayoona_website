"use client";
import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Menu, ChevronRight } from "lucide-react";
import Image from "next/image";

interface MegaMenuCategory {
    id: number;
    name: string;
    slug: string;
    parent?: number;
    description?: string;
    image?: {
        src?: string;
        alt?: string;
    } | string | null;
    count?: number;
    children?: MegaMenuCategory[];
    [k: string]: any;
}

interface MegaMenuProps {
    label?: string;
    categories: MegaMenuCategory[];
}

export default function MegaMenu({ label = "Toutes les catégories", categories }: MegaMenuProps) {
    const [open, setOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState<MegaMenuCategory | null>(null);
    const openT = useRef<number | null>(null);
    const closeT = useRef<number | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    const scheduleOpen = (d = 60) => {
        if (closeT.current) window.clearTimeout(closeT.current);
        if (openT.current) window.clearTimeout(openT.current);
        openT.current = window.setTimeout(() => setOpen(true), d);
    };

    const scheduleClose = (d = 200) => {
        if (openT.current) window.clearTimeout(openT.current);
        if (closeT.current) window.clearTimeout(closeT.current);
        closeT.current = window.setTimeout(() => {
            setOpen(false);
            setActiveCategory(null);
        }, d);
    };

    useEffect(() => {
        return () => {
            if (openT.current) window.clearTimeout(openT.current);
            if (closeT.current) window.clearTimeout(closeT.current);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpen(false);
                setActiveCategory(null);
            }
        };

        if (open) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [open]);

    // Filtrer les catégories principales (parent = 0)
    const mainCategories = categories.filter(cat => cat.parent === 0 || !cat.parent);

    return (
        <div
            ref={menuRef}
            className="relative"
            onMouseEnter={() => scheduleOpen(0)}
            onMouseLeave={() => scheduleClose(200)}
        >
            {/* Trigger Button */}
            <button
                className="flex items-center gap-2 text-[17px] font-medium text-gray-900 hover:text-primary transition-colors"
                onMouseEnter={() => scheduleOpen(60)}
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-haspopup="menu"
            >
                <Menu className="w-4 h-4" />
                {label}
                <svg
                    className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>

            {/* Buffer zone */}
            {open && (
                <div
                    className="absolute left-0 right-0 h-3 top-full z-40"
                    onMouseEnter={() => scheduleOpen(0)}
                />
            )}

            {/* Mega Menu Panel */}
            {open && (
                <div
                    role="menu"
                    className="absolute left-0 z-50 mt-3 bg-white shadow-2xl border border-gray-200 rounded-lg overflow-hidden"
                    onMouseEnter={() => scheduleOpen(0)}
                    onMouseLeave={() => scheduleClose(200)}
                    style={{ width: '800px', maxHeight: '600px' }}
                >
                    <div className="flex h-full">
                        {/* Left Panel - Main Categories */}
                        <div className="w-[280px] bg-gray-50 border border-gray-200 overflow-y-auto">
                            <ul className="py-2">
                                {mainCategories.map((category) => (
                                    <li
                                        key={category.id}
                                        onMouseEnter={() => setActiveCategory(category)}
                                        className={`
                                            flex items-center justify-between px-4 py-3 cursor-pointer transition-all duration-150
                                            ${activeCategory?.id === category.id
                                                ? 'bg-white text-primary font-semibold'
                                                : 'hover:bg-white hover:text-primary'
                                            }
                                        `}
                                    >
                                        <Link
                                            href={`/${category.slug}`}
                                            className="flex-1 flex items-center gap-3"
                                            onClick={() => setOpen(false)}
                                        >    
                                        <div className="flex-1 min-w-0">
                                                <div className="text-sm font-medium truncate">
                                                    {category.name}
                                                </div>
                                            </div>
                                        </Link>
                                        {category.children && category.children.length > 0 && (
                                            <ChevronRight className="w-4 h-4 flex-shrink-0" />
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right Panel - Subcategories */}
                        <div className="flex-1 px-4 pt-2 overflow-y-auto bg-white">
                            {activeCategory ? (
                                <div>
                                    <div className="mb-2">
                                        <h3 className="text-lg font-bold text-gray-900">
                                            {activeCategory.name}
                                        </h3>
                                    </div>

                                    {activeCategory.children && activeCategory.children.length > 0 ? (
                                        <div className="grid grid-cols-2 gap-4">
                                            {activeCategory.children.map((subCategory) => (
                                                <Link
                                                    key={subCategory.id}
                                                    href={`/${subCategory.slug}`}
                                                    className="group flex items-start gap-3 hover:transition-colors duration-150"
                                                    onClick={() => setOpen(false)}
                                                >
                                                    <div className="flex-1 min-w-0">
                                                        <div className="text-sm font-medium text-gray-900 group-hover:text-primary truncate">
                                                            {subCategory.name}
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8">
                                            <div className="text-gray-400 mb-2">
                                                <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                </svg>
                                            </div>
                                            <p className="text-sm text-gray-500">Aucune sous-catégorie disponible</p>
                                            <Link
                                                href={`/${activeCategory.slug}`}
                                                className="inline-block mt-4 text-primary hover:text-primary-dark font-medium text-sm"
                                                onClick={() => setOpen(false)}
                                            >
                                                Voir tous les produits →
                                            </Link>
                                        </div>
                                    )}

                                    {/* View All Link */}
                                    {activeCategory.children && activeCategory.children.length > 0 && (
                                        <div className="mt-6 pt-4 border-t border-gray-200">
                                            <Link
                                                href={`/${activeCategory.slug}`}
                                                className="inline-flex items-center text-primary hover:text-primary-dark font-medium text-sm group"
                                                onClick={() => setOpen(false)}
                                            >
                                                Voir tout dans {activeCategory.name}
                                                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400">
                                    <div className="text-center">
                                        <svg className="w-20 h-20 mx-auto mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                        </svg>
                                        <p className="text-sm">Survolez une catégorie pour voir les sous-catégories</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
