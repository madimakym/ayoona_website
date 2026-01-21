import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";

// Types pour les articles de blog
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

// Données mock pour les articles de blog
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
    },
    {
        id: "4",
        title: "Guide complet des normes HACCP pour la conservation des produits frais",
        category: "SÉCURITÉ ALIMENTAIRE >> NORMES & RÉGLEMENTATION",
        categorySlug: "securite-alimentaire",
        excerpt: "",
        image: "/img/blog/normes-haccp-conservation.jpg",
        publishedDate: "23 octobre 2025",
        readTime: "18 min",
        slug: "guide-normes-haccp-conservation-produits-frais"
    }
];

const recentPosts = [
    {
        title: "Les tendances alimentaires 2025 : ce que les professionnels doivent savoir",
        image: "/img/blog/tendances-alimentaires-2025.jpg"
    },
    {
        title: "5 astuces pour réduire le gaspillage alimentaire en restauration",
        image: "/img/blog/reduire-gaspillage-alimentaire.jpg"
    },
    {
        title: "Épices et condiments : comment bien choisir pour sublimer vos plats",
        image: "/img/blog/epices-condiments-choix.jpg"
    },
    {
        title: "L'importance de la traçabilité des produits alimentaires en 2025",
        image: "/img/blog/tracabilite-produits.jpg"
    }
];

// Article mis en avant (hero)
const featuredPost: BlogPost = {
    id: "featured",
    title: "Comment choisir ses fournisseurs alimentaires : le guide complet pour restaurateurs",
    category: "GUIDES & CONSEILS >> FOURNISSEURS & APPROVISIONNEMENT",
    categorySlug: "fournisseurs-approvisionnement",
    excerpt: "",
    image: "/img/blog/featured-fournisseurs-alimentaires.jpg",
    publishedDate: "30 octobre 2025",
    readTime: "14 min",
    slug: "choisir-fournisseurs-alimentaires-guide-restaurateurs"
};

export default function PostsPage() {
    return (
        <div className="min-h-screen bg-white">
            <section className="container mt-6 sm:mt-10 mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                    {/* Article principal */}
                    <div className="lg:col-span-2">
                        <Link href={`/posts/${featuredPost.slug}`}>
                            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer">
                                <div className="relative h-[300px] sm:h-[400px] lg:h-[550px]">
                                    <Image
                                        src={featuredPost.image}
                                        alt={featuredPost.title}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8 text-white">
                                    <h1 className="text-xl sm:text-2xl lg:text-4xl font-bold mb-3 sm:mb-4 leading-tight">
                                        {featuredPost.title}
                                    </h1>
                                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-300">
                                        <span className="whitespace-nowrap">Publié le {featuredPost.publishedDate}</span>
                                        <span className="hidden sm:inline">|</span>
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                                            <span className="whitespace-nowrap">Lecture : {featuredPost.readTime}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Sidebar - Posts récents */}
                    <div className="lg:col-span-1">
                        <div className="lg:sticky lg:top-4">
                            <h2 className="text-xs sm:text-sm font-bold text-gray-500 uppercase mb-3 sm:mb-4 tracking-wide">
                                POSTS RÉCENTS
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
                                {recentPosts.map((post, index) => (
                                    <Link
                                        key={index}
                                        href={`/posts/${post.title.toLowerCase().replace(/\s+/g, '-')}`}
                                        className="group block"
                                    >
                                        <div className="flex flex-col lg:flex-row gap-2 lg:gap-3">
                                            <div className="relative w-full lg:w-24 h-32 sm:h-40 lg:h-20 flex-shrink-0 rounded-lg overflow-hidden">
                                                <Image
                                                    src={post.image}
                                                    alt={post.title}
                                                    fill
                                                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xs sm:text-sm font-medium text-gray-900 line-clamp-3 group-hover:text-primary transition-colors">
                                                    {post.title}
                                                </h3>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section Posts à découvrir */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 mt-8 sm:mt-0 border-t border-gray-200">
                <div className="mb-6 sm:mb-8">
                    <h2 className="text-xl sm:text-2xl font-bold text-black mb-2">
                        POST À DÉCOUVRIR
                    </h2>
                    <div className="h-1 w-16 sm:w-20 bg-black"></div>
                </div>

                {/* Grille de posts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                    {blogPosts.map((post) => (
                        <Link
                            key={post.id}
                            href={`/posts/${post.slug}`}
                            className="group"
                        >
                            <article className="bg-white rounded-xl overflow-hidden transition-shadow duration-300 hover:shadow-xl">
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
                            </article>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
