"use client";
import { useState, useMemo, useEffect } from "react";
import ProductItem from "@components/productItem";
import { FormInput, FormSelect, SelectOption } from "@components/form";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { getProductsByCategoryId, getProducts } from "@lib/api/products-service";

interface ProductsClientProps {
  initialProducts: any[];
  categories: any[];
}

export default function ProductsClient({ initialProducts, categories }: ProductsClientProps) {
  // --------------------------------------------------------------------------
  // États - Filtres et recherche
  // --------------------------------------------------------------------------
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  // États pour les produits de l'API
  const [products, setProducts] = useState<any[]>(initialProducts);
  const [isLoading, setIsLoading] = useState(false);

  const productsPerPage = 20;

  // console.log("initialProducts", initialProducts);

  // --------------------------------------------------------------------------
  // Options pour les FormSelect
  // --------------------------------------------------------------------------
  const categoryOptions: SelectOption[] = [
    { key: "all", label: "Toutes les catégories" },
    ...categories.map(cat => ({
      key: cat.id.toString(),
      label: cat.name
    }))
  ];

  const priceOptions: SelectOption[] = [
    { key: "all", label: "Tous les prix" },
    { key: "0-5000", label: "Moins de 5 000 FCFA" },
    { key: "5000-10000", label: "5 000 - 10 000 FCFA" },
    { key: "10000-20000", label: "10 000 - 20 000 FCFA" },
    { key: "20000+", label: "Plus de 20 000 FCFA" }
  ];

  const sortOptions: SelectOption[] = [
    { key: "default", label: "Par défaut" },
    { key: "name-asc", label: "Nom (A-Z)" },
    { key: "name-desc", label: "Nom (Z-A)" },
    { key: "price-asc", label: "Prix croissant" },
    { key: "price-desc", label: "Prix décroissant" }
  ];

  // --------------------------------------------------------------------------
  // Effet - Récupération des produits par catégorie
  // --------------------------------------------------------------------------
  useEffect(() => {
    const fetchProductsByCategory = async () => {
      setIsLoading(true);
      try {
        if (selectedCategory === "all") {
          // Récupérer tous les produits
          const allProducts = await getProducts();
          setProducts(allProducts);
        } else {
          // Récupérer les produits par catégorie
          const categoryProducts = await getProductsByCategoryId(selectedCategory);
          setProducts(categoryProducts);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des produits:", error);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProductsByCategory();
  }, [selectedCategory]);

  // --------------------------------------------------------------------------
  // Logique - Filtrage et tri des produits
  // --------------------------------------------------------------------------
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    // Filtre par recherche
    if (searchQuery.trim()) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Le filtre par catégorie est maintenant géré par l'API via useEffect
    // Pas besoin de filtrer ici car products contient déjà les produits de la catégorie

    // Filtre par prix
    if (priceRange !== "all") {
      filtered = filtered.filter(product => {
        const price = parseFloat(product.price);
        switch (priceRange) {
          case "0-5000":
            return price < 5000;
          case "5000-10000":
            return price >= 5000 && price < 10000;
          case "10000-20000":
            return price >= 10000 && price < 20000;
          case "20000+":
            return price >= 20000;
          default:
            return true;
        }
      });
    }

    // Tri
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        break;
      case "price-desc":
        filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        break;
      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        // Tri par défaut (ordre d'origine)
        break;
    }

    return filtered;
  }, [products, searchQuery, priceRange, sortBy]);

  // --------------------------------------------------------------------------
  // Logique - Pagination
  // --------------------------------------------------------------------------
  const totalPages = Math.ceil(filteredAndSortedProducts.length / productsPerPage);
  const paginatedProducts = filteredAndSortedProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  // Réinitialiser la page lors du changement de filtres
  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  // --------------------------------------------------------------------------
  // Fonctions - Gestion des filtres
  // --------------------------------------------------------------------------
  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setPriceRange("all");
    setSortBy("default");
    setCurrentPage(1);
  };

  const hasActiveFilters = searchQuery || selectedCategory !== "all" || priceRange !== "all" || sortBy !== "default";

  return (
    <div className="flex flex-col lg:flex-row gap-6">

      {/* ====================================================================
          SIDEBAR - Filtres
          ==================================================================== */}
      <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">

          {/* En-tête filtres */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5" />
              Filtres
            </h2>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
                Réinitialiser
              </button>
            )}
          </div>

          {/* Filtre par catégorie */}
          <FormSelect
            label="Catégorie"
            value={selectedCategory}
            onChange={(value) => {
              setSelectedCategory(value);
              handleFilterChange();
            }}
            options={categoryOptions}
            placeholder="Toutes les catégories"
            className="mb-6"
          />

          {/* Filtre par prix */}
          <FormSelect
            label="Prix (FCFA)"
            value={priceRange}
            onChange={(value) => {
              setPriceRange(value);
              handleFilterChange();
            }}
            options={priceOptions}
            placeholder="Tous les prix"
            className="mb-6"
          />

          {/* Statistiques */}
          <div className="border-t pt-4">
            <p className="text-sm text-gray-600">
              <span className="font-semibold">{filteredAndSortedProducts.length}</span> produits trouvés
            </p>
          </div>
        </div>
      </aside>

      <main className="flex-1">

        {/* ----------------------------------------------------------
            BARRE D'ACTIONS - Recherche et tri
            ---------------------------------------------------------- */}
        {/* <div className="bg-white rounded-lg border-1 border-gray-200 py-4 px-4 mb-6"> */}
        <div className="py-4 px-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Recherche */}
            {/* <div className="flex-1">
              <FormInput
                placeholder="Rechercher un produit..."
                value={searchQuery}
                onChange={(value) => {
                  setSearchQuery(value);
                  handleFilterChange();
                }}
                startContent={<Search className="w-4 h-4 text-gray-400" />}
              />
            </div> */}

            {/* Bouton filtres mobile */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 h-12 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtres
            </button>

            {/* Tri */}
            <div className="w-full md:w-48">
              <FormSelect
                placeholder="Trier par"
                value={sortBy}
                onChange={(value) => setSortBy(value)}
                options={sortOptions}
              />
            </div>
          </div>

          {/* Filtres actifs */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mt-4">
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                  Recherche: {searchQuery}
                  <button
                    onClick={() => setSearchQuery("")}
                    className="hover:bg-gray-200 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedCategory !== "all" && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                  {categories.find(c => c.id.toString() === selectedCategory)?.name}
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className="hover:bg-gray-200 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {priceRange !== "all" && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                  Prix: {priceRange}
                  <button
                    onClick={() => setPriceRange("all")}
                    className="hover:bg-gray-200 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* ----------------------------------------------------------
            GRILLE DE PRODUITS
            ---------------------------------------------------------- */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="mt-4 text-gray-600">Chargement des produits...</p>
            </div>
          </div>
        ) : paginatedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {paginatedProducts.map((product) => (
                <ProductItem key={product.id} item={product} itemKey={product.id} />
              ))}
            </div>

            {/* ----------------------------------------------------------
                PAGINATION
                ---------------------------------------------------------- */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  Précédent
                </button>

                <div className="flex gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 py-2 text-sm rounded-lg transition-colors ${currentPage === pageNum
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                          }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  Suivant
                </button>
              </div>
            )}
          </>
        ) : (
          /* ----------------------------------------------------------
              MESSAGE VIDE - Aucun produit trouvé
              ---------------------------------------------------------- */
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">Aucun produit trouvé</h3>
              <p className="text-gray-600 mb-6">
                Essayez de modifier vos critères de recherche ou réinitialisez les filtres.
              </p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Réinitialiser les filtres
                </button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
