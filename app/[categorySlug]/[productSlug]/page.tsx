import { getProductBySlug } from "@lib/api/products-service";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "./product-gallery";
import ProductClient from "./product-client";

interface ProductPageProps {
  params: Promise<{ categorySlug: string; productSlug: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const { categorySlug, productSlug } = resolvedParams;

  const product = await getProductBySlug(productSlug);

  if (!product) {
    notFound();
  }

  // Get the primary category from product
  const productCategory = product.categories && product.categories.length > 0
    ? product.categories[0]
    : null;

  return (
    <div className="bg-[#F5F5F5]">
      <div className="container">
        <div className="md:py-10 px-8 py-10">
          <nav className="mb-8 text-sm">
            <ol className="flex items-center space-x-2">
              <li><Link href="/" className="text-gray-500 hover:text-primary">Accueil</Link></li>
              <li><span className="mx-2 text-gray-400">/</span></li>
              {productCategory && (
                <>
                  <li>
                    <Link
                      href={`/${productCategory.slug || categorySlug}`}
                      className="text-gray-500 hover:text-primary"
                    >
                      {productCategory.name || "Catégorie"}
                    </Link>
                  </li>
                  <li><span className="mx-2 text-gray-400">/</span></li>
                </>
              )}
              <li className="text-primary font-semibold">{product.name}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-6 md:gap-6">
            <ProductGallery images={product.images || []} />
            <ProductClient product={product} />
          </div>
          <h2 className="text-xl font-bold mt-30 p-0">Produits liés à cet article</h2>
          <h2 className="text-xl font-bold mt-20 p-0">Informations sur le produit</h2>
          {/* {product.description} */}
          {product.description && (
            <div className="border-t border-gray-200 pt-6 mt-6">
              <div
                className=" text-gray-700"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
