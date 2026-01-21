import ProductItem from "@components/productItem";
import { getAllCategories } from "@lib/api/categorie-service";
import { getProducts, getProductsByCategoryId } from "@lib/api/products-service";
import Link from "next/link";
import Image from "next/image";
import SectionHeader from "@components/SectionHeader";
import { Clock, Truck, ShoppingCart, Headphones } from "lucide-react";
import Banner from "@/shared/components/Header/banner";
import { getImageSrc } from "@/shared/lib/utils/global-const";

interface BlogPost {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  excerpt: string;
  image: string;
  publishedDate: string;
  readTime: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "10 aliments bio indispensables pour les professionnels de la restauration en 2025",
    category: "GUIDES & CONSEILS >> PRODUITS BIO & QUALITÉ",
    categorySlug: "produits-bio-qualite",
    excerpt: "",
    image: "/img/blog/aliments-bio-restauration.jpg",
    publishedDate: "27 octobre 2025",
    readTime: "12 min",
    slug: "aliments-bio-indispensables-professionnels-restauration-2025"
  },
  {
    id: "2",
    title: "Comment optimiser la gestion des stocks alimentaires dans votre établissement",
    category: "GESTION & ORGANISATION >> OPTIMISATION DES STOCKS",
    categorySlug: "gestion-stocks",
    excerpt: "",
    image: "/img/blog/gestion-stocks-alimentaires.jpg",
    publishedDate: "25 octobre 2025",
    readTime: "15 min",
    slug: "optimiser-gestion-stocks-alimentaires-etablissement"
  },
  {
    id: "3",
    title: "Les tendances alimentaires 2025 : ce que les professionnels doivent savoir",
    category: "TENDANCES & INNOVATIONS >> ACTUALITÉS FOOD",
    categorySlug: "tendances-innovations",
    excerpt: "",
    image: "/img/blog/tendances-alimentaires-2025.jpg",
    publishedDate: "28 octobre 2025",
    readTime: "10 min",
    slug: "tendances-alimentaires-2025-professionnels"
  }
];

export default async function Home() {
  const { data: categories } = await getAllCategories(1, 10);

  const [products, pizzaioloList, siropsList, sauceList, dessertList] = await Promise.all([
    getProducts(),
    getProductsByCategoryId("pizzaiolo"),
    getProductsByCategoryId("sirops-et-pur-es"),
    getProductsByCategoryId("sauces"),
    getProductsByCategoryId("desserts"),
  ]);

  return (
    <div className="min-h-screen bg-white">
      <Banner />

      <div className="bg-[#f5f5f5]">
        <div className="container text-center p-4 flex justify-between items-center gap-4">
          <div className="flex items-center gap-2 justify-center flex-1">
            <Truck className="w-5 h-5 text-primary" />
            <span>Livraison rapide en 24-48h</span>
          </div>
          <div className="flex items-center gap-2 justify-center flex-1">
            <ShoppingCart className="w-5 h-5 text-primary" />
            <span>Commande rapide et simple</span>
          </div>
          <div className="flex items-center gap-2 justify-center flex-1">
            <Headphones className="w-5 h-5 text-primary" />
            <span>Support client réactif</span>
          </div>
        </div>
      </div>

      <section className="container px-8 mt-20">
        <div className="mb-4 sm:mb-6">
          <SectionHeader
            title="Offres du jour"
            description="Offre limitée à ne pas manquer !"
            linkHref="/products"
          />
        </div>

        {/* Grille de produits - 5 premiers produits */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
          {pizzaioloList.slice(0, 5).map((product: any) => (
            <ProductItem key={product.id} item={product} itemKey={""} />
          ))}
        </div>
      </section>

      {/* ====================================================================
          SECTION CATÉGORIES - Navigation par catégorie
          ==================================================================== */}
      <section className="container mx-auto sm:px-6 py-6 sm:py-8">

        {/* En-tête de section */}
        <div className="mb-4 sm:mb-6">
          <SectionHeader
            title="Acheter par catégorie"
            description="Limite de temps offertes que vous ne pouvez pas manquer"
            linkText="En savoir plus"
            linkHref="/categories"
          />
        </div>

        {/* Grille de catégories - 6 premières catégories */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {categories.slice(0, 6).map((category) => (
            <Link
              href={`/${category.slug}`}
              key={category.id}
              className="text-center"
              data-aos="zoom-in-up"
            >
              <div className="text-center">

                {/* Carte catégorie avec image de fond */}
                <div className="bg-gray-400 rounded-xl sm:rounded-2xl relative shadow-lg flex items-end">
                  <div
                    className="w-full h-40 sm:h-56 lg:h-90 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 relative bg-cover bg-center bg-no-repeat transition-all duration-300 ease-in-out hover:scale-105"
                    style={{ backgroundImage: `url(${getImageSrc(category.image)})` }}
                  >
                    {/* Overlay sombre */}
                    <div className="absolute inset-0 bg-black/20 rounded-xl sm:rounded-2xl"></div>

                    {/* Texte de la catégorie */}
                    <div className="absolute bottom-3 sm:bottom-6 lg:bottom-10 left-3 sm:left-4 lg:left-6 right-3 sm:right-4 lg:right-6">
                      <h3 className="text-white font-bold text-sm sm:text-lg lg:text-[22px] text-left">{category.name}</h3>
                      <p className="text-white text-xs sm:text-sm lg:text-[18px] text-left line-clamp-2">{category.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ====================================================================
          SECTION BANNIÈRE - Bannière publicitaire pleine largeur
          ==================================================================== */}
      <section className="container px-4 sm:px-6 lg:px-8 py-2">
        <Image src="/img/banner-sm.png" alt="Banner" width={1200} height={300} className="w-full rounded-lg sm:rounded-xl" priority />
      </section>

      {/* ====================================================================
          SECTION PRODUITS - Sirops MATHIEU TEISSERE
          ==================================================================== */}
      <section className="container px-4 sm:px-6 lg:px-8 py-2">
        <div className="mt-8 sm:mt-12 lg:mt-16">

          {/* En-tête de section */}
          <div className="mb-4 sm:mb-6">
            <SectionHeader
              title="A la découverte des sirops et purées de fruits MATHIEU TEISSERE"
              description="Des saveurs Uniques et Authentiques depuis 1720 !"
              linkText="En savoir plus"
              linkHref={`/sirops-et-pur-es?name=Sirops et purées`}
            />
          </div>

          {/* Grille de produits - 5 premiers produits */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
            {siropsList.slice(0, 5).map((product: any) => (
              <ProductItem key={product.id} item={product} itemKey={""} />
            ))}
          </div>
        </div>
      </section>

      <section className="container px-4 sm:px-6 lg:px-8 py-2">
        {/* En-tête de section */}
        <div className="mb-4 sm:mb-6">
          <SectionHeader
            title="Les Sauces  FARM sont disponibles chez  nous !"
            description="Les meilleures sauces FARM sont disponibles chez  nous !"
            linkText="En savoir plus"
            linkHref={`/sauces?name=sauces`}
          />
        </div>

        {/* Grille de produits - 5 premiers produits */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
          {sauceList.slice(0, 5).map((product: any) => (
            <ProductItem key={product.id} item={product} itemKey={""} />
          ))}
        </div>
      </section>

      <section className="container px-4 sm:px-6 lg:px-8 py-2">
        {/* En-tête de section */}
        <div className="mb-4 sm:mb-6">
          <SectionHeader
            title="Dessert à la carte"
            description="Dessert à la carte disponible chez  nous !"
            linkText="En savoir plus"
            linkHref={`/desserts?name=desserts`}
          />
        </div>

        {/* Grille de produits - 5 premiers produits */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
          {dessertList.slice(0, 5).map((product: any) => (
            <ProductItem key={product.id} item={product} itemKey={""} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 mt-8 sm:mt-0">
        <div className="mb-4 sm:mb-6">
          <SectionHeader
            title="Post à découvrir"
            description="Derniers articles du blog"
            linkText="En savoir plus"
            linkHref="/posts"
          />
        </div>

        {/* Grille de posts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl overflow-hidden transition-shadow duration-300 hover:shadow-xl">
              <Link
                href={`/posts/${post.slug}`}
                className="group block"
              >
                <div className="relative h-[200px] sm:h-[240px] md:h-[280px] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                    <span className="whitespace-nowrap">Publié le {post.publishedDate}</span>
                    <span className="hidden sm:inline">|</span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="whitespace-nowrap">Lecture : {post.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
