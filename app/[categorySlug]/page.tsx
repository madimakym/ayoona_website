import ProductItem from "@components/productItem";
import { getProductsByCategoryId } from "@lib/api/products-service";
import { getCategoryBySlug } from "@lib/api/categorie-service";
import Link from "next/link";
import Image from "next/image";
import { getImageSrc } from "@/shared/lib/utils/global-const";

interface CategoryProductsPageProps {
  params: Promise<{ categorySlug: string }>
  searchParams: Promise<{ name?: string }>
}

export default async function CategoryProductsPage({ params }: CategoryProductsPageProps) {
  const resolvedParams = await params;
  const categorySlug = resolvedParams.categorySlug;

  // First, get the category to retrieve its ID
  const category = await getCategoryBySlug(categorySlug);

  // Then fetch products using the category ID (more optimal than slug)
  const products = category?.id
    ? await getProductsByCategoryId(category.id)
    : [];

  const categoryName = category?.name || "Catégorie";
  const categoryDescription = category?.description;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Category Header Banner */}      
      {category?.image && (
        <div className="relative h-48 sm:h-64 md:h-80 w-full overflow-hidden">
          <Image
            src={getImageSrc(category.image) || ""}
            alt={category?.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12">
            <div className="container mx-auto">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                {categoryName}
              </h1>
              {categoryDescription && (
                <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-2xl">
                  {categoryDescription}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav className="text-sm mb-6">
          <ol className="flex items-center space-x-2">
            <li><Link href="/" className="text-gray-500 hover:text-primary transition-colors">Accueil</Link></li>
            <li><span className="mx-2 text-gray-400">/</span></li>
            <li className="text-primary font-semibold">{categoryName}</li>
          </ol>
        </nav>

        {/* Products Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {products && products.length > 0
              ? `${products.length} produit${products.length > 1 ? 's' : ''} trouvé${products.length > 1 ? 's' : ''}`
              : 'Aucun produit trouvé'
            }
          </p>
        </div>

        {/* Products Grid */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {products.map((item: any) => (
              <ProductItem key={item.id} item={item} itemKey={item.id} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <svg className="w-24 h-24 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun produit disponible</h3>
            <p className="text-gray-600 mb-6">Cette catégorie ne contient pas encore de produits.</p>
          </div>
        )}
      </div>
    </div>
  );
}
