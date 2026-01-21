import { getProducts } from "@lib/api/products-service";
import { getAllCategories } from "@lib/api/categorie-service";
import SectionHeader from "@components/SectionHeader";
import ProductsClient from "./products-client";

// ============================================================================
// MÉTADONNÉES - SEO
// ============================================================================
export const metadata = {
  title: "Tous nos produits | Vente de produits de qualité",
  description: "Découvrez notre large gamme de produits de qualité. Filtrez par catégorie, prix et trouvez exactement ce que vous cherchez.",
};

// ============================================================================
// COMPOSANT PRINCIPAL - Page Produits
// ============================================================================
export default async function ProductsPage() {
  // --------------------------------------------------------------------------
  // Récupération des données (Server Side)
  // --------------------------------------------------------------------------
  const products = await getProducts();
  const { data: categories } = await getAllCategories(1, 100);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-gray-200">
        <div className="container mx-auto py-8">
          <SectionHeader
            title="Tous nos produits"
            description={`Découvrez notre sélection de ${products.length} produits de qualité`}
          />
        </div>
      </div>
      <div className="container mx-auto py-8">
        <ProductsClient
          initialProducts={products}
          categories={categories}
        />
      </div>
    </div>
  );
}
