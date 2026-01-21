'use client';

import { useState, useEffect, useRef } from 'react';
import { Modal, ModalContent, ModalBody } from "@heroui/react";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { API_ROOT } from "@config/global-vars";
import { useLazySearchProductQuery } from "@lib/api/products-api";

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [searchProduct] = useLazySearchProductQuery();
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [recentSearches, setRecentSearches] = useState<string[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    // Charger les recherches récentes depuis localStorage
    useEffect(() => {
        const saved = localStorage.getItem('recentSearches');
        if (saved) {
            setRecentSearches(JSON.parse(saved));
        }
    }, []);

    // Focus sur l'input quand le modal s'ouvre
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
        }
    }, [isOpen]);

    const handleSearch = async (query: string) => {
        setSearchQuery(query);

        if (query.length > 2) {
            setIsLoading(true);
            try {
                const result = await searchProduct(query).unwrap();
                console.log("Search results:", result);

                // Gérer la structure de réponse avec data
                if (result && result.data && Array.isArray(result.data)) {
                    setSearchResults(result.data);
                } else if (Array.isArray(result)) {
                    setSearchResults(result);
                } else {
                    setSearchResults([]);
                }
            } catch (error) {
                console.error("Error searching products:", error);
                setSearchResults([]);
            } finally {
                setIsLoading(false);
            }
        } else {
            setSearchResults([]);
            setIsLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        handleSearch(value);
    };

    const handleProductClick = (productName: string) => {
        // Ajouter à l'historique des recherches
        const updatedSearches = [productName, ...recentSearches.filter(s => s !== productName)].slice(0, 5);
        setRecentSearches(updatedSearches);
        localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));

        onClose();
        setSearchQuery("");
        setSearchResults([]);
    };

    const handleRecentSearchClick = (search: string) => {
        setSearchQuery(search);
        handleSearch(search);
    };

    const clearRecentSearches = () => {
        setRecentSearches([]);
        localStorage.removeItem('recentSearches');
    };

    const formatPrice = (price: string) => {
        return new Intl.NumberFormat('fr-FR', {
            minimumFractionDigits: 0,
        }).format(Number(price)) + ' FCFA';
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            size="2xl"
            backdrop="blur"
            classNames={{
                base: "mt-20",
                body: "p-0"
            }}
        >
            <ModalContent>
                <ModalBody>
                    <div className="p-0">
                        {/* Header de recherche */}
                        <div className="flex items-center p-4 border-b border-gray-200">
                            <Search className="w-5 h-5 text-gray-400 mr-3" />
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Rechercher des produits..."
                                value={searchQuery}
                                onChange={handleInputChange}
                                className="flex-1 text-lg outline-none placeholder-gray-400"
                            />
                        </div>

                        {/* Contenu des résultats */}
                        <div className="max-h-96 overflow-y-auto">
                            {searchQuery.length === 0 ? (
                                // Recherches récentes
                                <div className="p-4">
                                    {recentSearches.length > 0 && (
                                        <div>
                                            <div className="flex justify-between items-center mb-3">
                                                <h3 className="text-sm font-medium text-gray-900">Recherches récentes</h3>
                                                <button
                                                    onClick={clearRecentSearches}
                                                    className="text-xs text-primary hover:underline"
                                                >
                                                    Effacer tout
                                                </button>
                                            </div>
                                            <div className="space-y-2">
                                                {recentSearches.map((search, index) => (
                                                    <button
                                                        key={index}
                                                        onClick={() => handleRecentSearchClick(search)}
                                                        className="flex items-center w-full p-2 text-left hover:bg-gray-50 rounded-lg"
                                                    >
                                                        <Search className="w-4 h-4 text-gray-400 mr-3" />
                                                        <span className="text-gray-700">{search}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {recentSearches.length === 0 && (
                                        <div className="text-center py-8 text-gray-500">
                                            <Search className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                            <p>Commencez à taper pour rechercher des produits</p>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div>
                                    {isLoading ? (
                                        <div className="p-8 text-center">
                                            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
                                            <p className="text-gray-500">Recherche en cours...</p>
                                        </div>
                                    ) : searchResults.length > 0 ? (
                                        <div className="p-2">
                                            <div className="mb-3 px-2">
                                                <span className="text-sm text-gray-500">
                                                    {searchResults.length} résultat{searchResults.length > 1 ? 's' : ''} pour "{searchQuery}"
                                                </span>
                                            </div>
                                            {searchResults.map((product) => (
                                                <Link
                                                    key={product.id}
                                                    href={`/${product.slug}`}
                                                    onClick={() => handleProductClick(product.name)}
                                                    className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors"
                                                >
                                                    <img
                                                        src={`${API_ROOT}/uploads/${product.image}`}
                                                        alt={product.name}
                                                        className="w-16 h-16 object-cover rounded-lg mr-4"
                                                        onError={(e) => {
                                                            e.currentTarget.src = '/img/placeholder.jpg';
                                                        }}
                                                    />
                                                    <div className="flex-1">
                                                        <h4 className="font-medium text-gray-900 mb-1">
                                                            {product.name}
                                                        </h4>
                                                        <p className="text-primary font-semibold">
                                                            {formatPrice(product.price)}
                                                        </p>
                                                        {product.description && (
                                                            <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                                                                {product.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    ) : searchQuery.length > 2 ? (
                                        <div className="p-8 text-center text-gray-500">
                                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                                <Search className="w-8 h-8 text-gray-400" />
                                            </div>
                                            <p className="mb-2">Aucun produit trouvé</p>
                                            <p className="text-sm">Essayez d'autres mots-clés</p>
                                        </div>
                                    ) : null}
                                </div>
                            )}
                        </div>
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
}