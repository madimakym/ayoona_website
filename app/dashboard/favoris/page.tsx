"use client";

import { Spinner, Button } from "@heroui/react";
import { useDeleteFavoriteMutation, useFetchFavoritesQuery } from "@lib/api/favorite-api";
import { API_ROOT } from "@config/global-vars";

export default function FavoritesPage() {
    const { data: favorites, isLoading, isError } = useFetchFavoritesQuery({});
    const [deleteFavorite] = useDeleteFavoriteMutation();

    if (isLoading)
        return (
            <div className="flex justify-center p-8">
                <Spinner size="lg" />
            </div>
        );

    if (isError)
        return (
            <div className="text-center text-danger p-8">
                Erreur lors du chargement des favoris
            </div>
        );

    const onDeleteFavorite = async (id: number) => {
        try {
            await deleteFavorite(id).unwrap();
        } catch (error) {
            console.error("Failed to delete favorite:", error);
        }
    }

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold">Vos favoris</h1>
            </div>

            <div className="space-y-6">
                {favorites?.map((item: any, index: number) => (
                    <div key={item.id || index} className="flex flex-col md:flex-row items-start gap-4 border-b border-gray-200 pb-6">
                        <div className="relative w-full md:w-40 h-40 md:h-32 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                            <img src={`${API_ROOT}/uploads/${item.product.image}`} alt={item.product.name} />
                        </div>

                        <div className="flex-1">
                            <p className="font-medium text-gray-800">{item.product.name} {item.id}</p>
                            {item.product.description && (
                                <p className="text-sm text-gray-500 line-clamp-2">{item.product.description}</p>
                            )}
                            <div className="flex items-center gap-3 mt-3">
                                <span className="text-lg font-semibold text-black">
                                    {item.product.price} €
                                </span>
                                {item.discount && (
                                    <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-md">
                                        Prix réduit de {item.discount} €
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="md:ml-auto mt-3 md:mt-0">
                            <Button
                                color="primary"
                                variant="solid"
                                className="w-full md:w-auto"
                                onPress={() => onDeleteFavorite(item.product.id)}
                            >Supprimer des favoris
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
