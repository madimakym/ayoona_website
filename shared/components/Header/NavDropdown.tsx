import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

export default function NavDropdown({ label = "", categories }: { label?: string; categories?: any[]; }) {
    const [open, setOpen] = useState(false);
    const openT = useRef<number | null>(null);
    const closeT = useRef<number | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const scheduleOpen = (d = 60) => {
        if (closeT.current) window.clearTimeout(closeT.current);
        if (openT.current) window.clearTimeout(openT.current);
        openT.current = window.setTimeout(() => setOpen(true), d);
    };

    const scheduleClose = (d = 160) => {
        if (openT.current) window.clearTimeout(openT.current);
        if (closeT.current) window.clearTimeout(closeT.current);
        closeT.current = window.setTimeout(() => setOpen(false), d);
    };

    // Nettoyage des timeouts lors du démontage du composant
    useEffect(() => {
        return () => {
            if (openT.current) window.clearTimeout(openT.current);
            if (closeT.current) window.clearTimeout(closeT.current);
        };
    }, []);

    // Gérer les clics en dehors du dropdown pour le fermer
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };

        if (open) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [open]);

    return (
        <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => scheduleOpen(0)}
            onMouseLeave={() => scheduleClose(160)}
        >
            {/* Trigger */}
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
                    className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path d="M5.2 7.5L10 12.3l4.8-4.8" />
                </svg>
            </button>

            {/* Zone tampon invisible pour éviter le problème de "trou" */}
            {open && (
                <div
                    className="absolute left-0 right-0 h-3 top-full z-40"
                    onMouseEnter={() => scheduleOpen(0)}
                />
            )}

            {/* Panel */}
            {open && (
                <div
                    role="menu"
                    className="absolute left-1/2 z-50 mt-3 w-[220px] -translate-x-1/2 rounded-lg bg-white shadow-lg ring-1 ring-gray-200   animate__faster"
                    onMouseEnter={() => scheduleOpen(0)}
                    onMouseLeave={() => scheduleClose(160)}
                >
                    <ul className="py-">
                        {categories?.map((item, index) => (
                            <li key={index}>
                                <Link href={`/${item.slug}?name=${encodeURIComponent(item.name)}`}
                                    className="block px-4 py-2 hover:bg-gray-50 hover:text-primary transition-colors duration-150 text-gray-800"
                                    onClick={() => setOpen(false)}>
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
