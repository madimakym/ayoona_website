"use client";
import { useState, useEffect } from "react";
import { useCart } from "@lib/contexts/cart-context";
import { useNotification } from "@lib/contexts/notification-context";
import { useCheckFavoritesQuery, useCreateFavoriteMutation, useDeleteFavoriteMutation } from "@lib/api/favorite-api";

export default function ProductClient({ product }: { product: any }) {
  const [memberSince, setMemberSince] = useState<string>("");
  const { addToCart } = useCart();
  const { showSuccess } = useNotification();
  const [createFavorite] = useCreateFavoriteMutation();
  const [deleteFavorite] = useDeleteFavoriteMutation();
  const { data: productFavorite } = useCheckFavoritesQuery(product?.id);


  useEffect(() => {
    if (product.user?.createdAt) {
      setMemberSince(new Date(product.user.createdAt).toLocaleDateString());
    }
  }, [product.user?.createdAt]);

  const handleAddToCart = () => {
    addToCart({
      id: product.id?.toString() || product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0]?.src || "",
      slug: product.slug,
      category: product.category_name || product.category,
    });
    showSuccess("Produit ajouté au panier", "Succès");
  };

  const handleFavorite = () => {
    if (productFavorite?.isFavorite) {
      deleteFavorite(product.id).unwrap()
        .then(() => {
          showSuccess("Produit retiré des favoris", "Succès");
        })
    } else {
      createFavorite({ productId: product.id }).unwrap()
        .then(() => {
          showSuccess("Produit ajouté aux favoris", "Succès");
        })
    }
  };

  return (
    <div className="blc-right">
      <h1 className="text-[22px] font-semibold mb-4">{product.name}</h1>

      {/* Short description */}
      {product.short_description && (
        <div
          className="text-gray-700 mb-4 text-sm md:text-base"
          dangerouslySetInnerHTML={{ __html: product.short_description }}
        />
      )}

      {/* Price */}
      <div className="mb-2">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl md:text-2xl font-semibold text-primary">{product.price} FCFA</span>
          {product.regular_price && product.sale_price && product.on_sale && (
            <span className="text-[18px] text-gray-400 line-through">{product.regular_price} FCFA</span>
          )}
        </div>
      </div>

      {/* Stock status */}
      {product.stock_status && (
        <div className="mb-6">
          <span className={`text-sm font-medium ${product.stock_status !== 'instock' && 'text-red-600'}`}>
            <span className={`${product.stock_status !== 'instock' && 'bg-red-600'
              }`}></span>
            {product.stock_status !== 'instock' && 'Rupture de stock'}
          </span>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="bg-[#FFD815] flex items-center text-[14px] justify-center cursor-pointer text-black px-6 py-2 rounded-[20px] font-medium  hover:bg-primary-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleAddToCart}>
          {product.stock_status === 'instock' ? 'Ajouter au panier' : 'Rupture de stock'}
        </div>
        <div className="bg-[#FFA41C] flex items-center text-[14px] justify-center cursor-pointer text-black px-6 py-2 rounded-[20px] font-medium  hover:bg-primary-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => handleFavorite()}>
          {productFavorite?.isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        </div>
      </div>

      {/* Full description */}
      {product.description && (
        <div className="border-t border-gray-200 pt-6 mt-6">
          <h2 className="text-xl font-bold mb-0 p-0">Description</h2>
          <div
            className=" text-gray-700"
            dangerouslySetInnerHTML={{ __html: product.short_description }}
          />
        </div>
      )}

      {/* Additional product info */}
      <div className="border-t border-gray-200 pt-6 mt-6">
        <h3 className="text-lg font-semibold mb-3">Informations produit</h3>
        <dl className="grid grid-cols-1 gap-2 text-sm">
          {product.sku && (
            <>
              <dt className="font-medium text-gray-500">SKU:</dt>
              <dd className="text-gray-900 mb-2">{product.sku}</dd>
            </>
          )}
          {product.categories && product.categories.length > 0 && (
            <>
              <dt className="font-medium text-gray-500">Catégorie{product.categories.length > 1 ? 's' : ''}:</dt>
              <dd className="text-gray-900 mb-2">
                {product.categories.map((cat: any, idx: number) => (
                  <span key={cat.id}>
                    {cat.name}
                    {idx < product.categories.length - 1 && ', '}
                  </span>
                ))}
              </dd>
            </>
          )}
          {product.weight && (
            <>
              <dt className="font-medium text-gray-500">Poids:</dt>
              <dd className="text-gray-900 mb-2">{product.weight} kg</dd>
            </>
          )}
          {product.dimensions && (product.dimensions.length || product.dimensions.width || product.dimensions.height) && (
            <>
              <dt className="font-medium text-gray-500">Dimensions:</dt>
              <dd className="text-gray-900 mb-2">
                {product.dimensions.length} × {product.dimensions.width} × {product.dimensions.height} cm
              </dd>
            </>
          )}
        </dl>
      </div>
    </div>
  );
}
