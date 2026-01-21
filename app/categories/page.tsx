import { getAllCategories } from "@lib/api/categorie-service";
import Link from "next/link";
import { API_ROOT } from "@config/global-vars";
import SectionHeader from "@components/SectionHeader";

export default async function Page() {
    const { data: categories } = await getAllCategories();

    return (
        <div className="min-h-screen bg-white">
            <section className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {/* En-tête de section */}
                <div className="mb-6">
                    <SectionHeader
                        title="Toutes les catégories"
                        description="Découvrez tous nos produits par catégorie"
                    />
                </div>

                {/* Grille de catégories */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
                    {categories.map((category) => (
                        <Link
                            href={`/${category.slug}`}
                            key={category.id}
                            className="text-center"
                        >
                            <div className="text-center">
                                {/* Carte catégorie avec image de fond */}
                                <div className="bg-gray-400 rounded-xl sm:rounded-2xl relative shadow-lg flex items-end overflow-hidden">
                                    <div
                                        className="w-full h-48 sm:h-56 md:h-64 rounded-xl sm:rounded-2xl p-4 sm:p-6 relative bg-cover bg-center bg-no-repeat transition-all duration-300 ease-in-out hover:scale-105"
                                        style={{ backgroundImage: `url(${API_ROOT}/uploads/${category.image})` }}
                                        
                                    >
                                        {/* Overlay sombre */}
                                        <div className="absolute inset-0 bg-black/20 rounded-xl sm:rounded-2xl"></div>

                                        {/* Texte de la catégorie */}
                                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                                            <h3 className="text-white font-bold text-base sm:text-lg md:text-xl text-left">{category.name}</h3>
                                            {category.description && (
                                                <p className="text-white text-xs sm:text-sm md:text-base text-left line-clamp-2">{category.description}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
