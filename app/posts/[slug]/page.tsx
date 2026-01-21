import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, ArrowLeft, Search } from "lucide-react";

// Type pour les articles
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
    author: string;
    content: {
        introduction: string;
        sections: Array<{
            title?: string;
            content: string;
            image?: string;
        }>;
    };
}

// Données mock pour les articles (à remplacer par une vraie base de données)
const blogPostsData: Record<string, BlogPost> = {
    "choisir-fournisseurs-alimentaires-guide-restaurateurs": {
        id: "featured",
        title: "Comment choisir ses fournisseurs alimentaires : le guide complet pour restaurateurs",
        category: "GUIDES & CONSEILS >> FOURNISSEURS & APPROVISIONNEMENT",
        categorySlug: "fournisseurs-approvisionnement",
        excerpt: "Découvrez les critères essentiels pour sélectionner les meilleurs fournisseurs alimentaires et garantir la qualité de vos produits.",
        image: "/img/blog/featured-fournisseurs-alimentaires.jpg",
        publishedDate: "30 octobre 2025",
        readTime: "14 min",
        slug: "choisir-fournisseurs-alimentaires-guide-restaurateurs",
        author: "NeatlikAI",
        content: {
            introduction: "Le choix des fournisseurs alimentaires est une décision stratégique cruciale pour tout restaurateur. La qualité de vos plats, la satisfaction de vos clients et la rentabilité de votre établissement en dépendent directement. Dans ce guide complet, nous vous dévoilons tous les critères à prendre en compte pour faire les bons choix.",
            sections: [
                {
                    title: "Les critères de qualité essentiels",
                    content: "La qualité des produits est le premier critère à évaluer. Vérifiez les certifications (bio, Label Rouge, AOP, etc.), demandez des échantillons et n'hésitez pas à visiter les installations de vos fournisseurs potentiels. Un bon fournisseur sera transparent sur ses méthodes de production et la traçabilité de ses produits."
                },
                {
                    title: "L'importance de la fiabilité et de la ponctualité",
                    content: "Un fournisseur fiable respecte ses engagements en termes de délais et de quantités. Pourtant, selon une étude FESP 2023, 70% des litiges qualité dans le secteur alimentaire proviennent d'une absence de système structuré de collecte et d'analyse des retours clients.",
                    image: "/img/blog/gestion-stocks-alimentaires.jpg"
                },
                {
                    title: "Cette lacune explique pourquoi tant de prestataires peinent",
                    content: "À transformer les observations ponctuelles en améliorations durables de leur service. Découvrez comment structurer votre collecte de feedback, pourquoi l'analyse qualitative révèle les vrais enjeux de satisfaction, et la méthode pour intégrer ces retours dans votre stratégie d'amélioration continue."
                },
                {
                    title: "Le rapport qualité-prix",
                    content: "Le prix ne doit pas être le seul critère de décision. Comparez les offres en tenant compte de la qualité, des services annexes (conseil, formation, SAV) et de la flexibilité des conditions de paiement. Un fournisseur légèrement plus cher mais plus fiable peut s'avérer plus rentable à long terme."
                },
                {
                    title: "La diversité et la disponibilité des produits",
                    content: "Optez pour des fournisseurs qui proposent une large gamme de produits et qui peuvent s'adapter à vos besoins saisonniers. La capacité à fournir des produits de substitution en cas de rupture de stock est également un atout majeur."
                },
                {
                    title: "Les services et l'accompagnement",
                    content: "Un bon fournisseur ne se contente pas de livrer des produits. Il vous accompagne avec des conseils, des formations sur les nouveaux produits, et un service client réactif. Ces services à valeur ajoutée peuvent faire toute la différence dans votre activité quotidienne."
                }
            ]
        }
    },
    "aliments-bio-indispensables-professionnels-restauration-2025": {
        id: "1",
        title: "10 aliments bio indispensables pour les professionnels de la restauration en 2025",
        category: "GUIDES & CONSEILS >> PRODUITS BIO & QUALITÉ",
        categorySlug: "produits-bio-qualite",
        excerpt: "Découvrez les aliments bio incontournables qui répondent aux attentes des consommateurs modernes.",
        image: "/img/blog/aliments-bio-restauration.jpg",
        publishedDate: "27 octobre 2025",
        readTime: "12 min",
        slug: "aliments-bio-indispensables-professionnels-restauration-2025",
        author: "NeatlikAI",
        content: {
            introduction: "En 2025, la demande pour des produits bio continue de croître. Les consommateurs sont de plus en plus attentifs à la qualité et à l'origine des aliments qu'ils consomment. Voici les 10 aliments bio essentiels à intégrer dans votre carte.",
            sections: [
                {
                    title: "1. Les légumes de saison bio",
                    content: "Les légumes bio de saison sont la base d'une cuisine saine et savoureuse. Privilégiez les circuits courts et les producteurs locaux pour garantir fraîcheur et qualité."
                },
                {
                    title: "2. Les céréales complètes bio",
                    content: "Riz, quinoa, épeautre... Les céréales complètes bio apportent des nutriments essentiels et séduisent une clientèle soucieuse de sa santé."
                },
                {
                    title: "3. Les huiles végétales bio",
                    content: "Huile d'olive, de colza, de noix... Les huiles bio de première pression à froid conservent toutes leurs qualités nutritionnelles et gustatives."
                },
                {
                    title: "4. Les œufs bio",
                    content: "Incontournables en cuisine, les œufs bio provenant de poules élevées en plein air garantissent une qualité supérieure."
                },
                {
                    title: "5. Les produits laitiers bio",
                    content: "Fromages, yaourts, crème fraîche... Les produits laitiers bio répondent aux attentes des consommateurs en termes de bien-être animal et de qualité."
                }
            ]
        }
    },
    "optimiser-gestion-stocks-alimentaires-etablissement": {
        id: "2",
        title: "Comment optimiser la gestion des stocks alimentaires dans votre établissement",
        category: "GESTION & ORGANISATION >> OPTIMISATION DES STOCKS",
        categorySlug: "gestion-stocks",
        excerpt: "Méthodes et outils pour une gestion efficace des stocks qui réduit le gaspillage et améliore la rentabilité.",
        image: "/img/blog/gestion-stocks-alimentaires.jpg",
        publishedDate: "25 octobre 2025",
        readTime: "15 min",
        slug: "optimiser-gestion-stocks-alimentaires-etablissement",
        author: "NeatlikAI",
        content: {
            introduction: "Une gestion optimale des stocks alimentaires est cruciale pour la rentabilité d'un établissement de restauration. Elle permet de réduire le gaspillage, d'optimiser les coûts et de garantir la disponibilité des produits.",
            sections: [
                {
                    title: "La méthode FIFO (First In, First Out)",
                    content: "Cette méthode consiste à utiliser en priorité les produits arrivés en premier. Elle est essentielle pour les produits périssables et permet de limiter considérablement le gaspillage."
                },
                {
                    title: "Les outils numériques de gestion",
                    content: "Les logiciels de gestion de stocks permettent un suivi en temps réel, des alertes automatiques et une meilleure planification des commandes."
                },
                {
                    title: "L'inventaire régulier",
                    content: "Réaliser des inventaires fréquents permet de détecter rapidement les écarts, d'identifier les produits à rotation lente et d'ajuster les commandes en conséquence."
                }
            ]
        }
    }
};

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function BlogPostPage({ params }: PageProps) {
    const { slug } = await params;
    const post = blogPostsData[slug];

    // Si l'article n'existe pas, afficher une erreur 404
    if (!post) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Article non trouvé</h1>
                    <Link href="/posts" className="text-blue-600 hover:underline">
                        Retour au blog
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Contenu principal */}
            <article className="container py-6 mx-auto px-4 sm:px-6 lg:pt-15 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contenu de l'article */}
                    <div className="lg:col-span-2">
                        {/* Header de l'article */}
                        <div className="mb-8">
                            <h1 className="text-3xl lg:text-3xl font-bold text-gray-900 mb-6 leading-tight">
                                {post.title}
                            </h1>
                            <div className="h-1 w-24 bg-black mb-6"></div>

                            {/* Meta informations */}
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-8">
                                {/* <Link
                                    href="#"
                                    className="text-blue-600 hover:underline font-medium"
                                >
                                    {post.author}
                                </Link> */}
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    {post.publishedDate}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    Lecture : {post.readTime}
                                </span>
                            </div>
                        </div>

                        {/* Image principale */}
                        <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden mb-8">
                            <Image
                                src={post.image}
                                alt={post.title}
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Introduction */}
                        <div className="prose prose-lg max-w-none mb-8">
                            <p className="text-lg text-gray-700 leading-relaxed">
                                {post.content.introduction}
                            </p>
                        </div>

                        {/* Sections du contenu */}
                        <div className="space-y-8">
                            {post.content.sections.map((section, index) => (
                                <div key={index}>
                                    {section.title && (
                                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                            {section.title}
                                        </h2>
                                    )}
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        {section.content}
                                    </p>
                                    {section.image && (
                                        <div className="relative h-[300px] rounded-xl overflow-hidden my-6">
                                            <Image
                                                src={section.image}
                                                alt={section.title || ""}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Call to action */}
                        <div className="mt-12 bg-gradient-to-r bg-primary rounded-2xl p-8 text-white text-center">
                            <h3 className="text-2xl font-bold mb-4">
                                Trouvez vos fournisseurs alimentaires idéaux
                            </h3>
                            <p className="mb-6 text-blue-100">
                                Disponible de suite. Où que vous soyez. Pour tout besoin.
                            </p>
                            <button className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors inline-flex items-center gap-2">
                                Découvrir nos produits
                                <ArrowLeft className="w-4 h-4 rotate-180" />
                            </button>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-4 space-y-6">
                            {/* Barre de recherche */}
                            <div>
                                <p className="text-sm font-semibold text-gray-500 mb-3">Search for</p>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Rechercher un article..."
                                        className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                                    />
                                    <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700">
                                        <Search className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Liste numérotée */}
                            <div className="bg-gray-50 rounded-lg p-6">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl font-bold text-gray-400">1.</span>
                                            <div>
                                                <span className="text-sm font-medium">Watch </span>
                                                <span className="text-sm font-bold">Full</span>
                                                <span className="text-sm font-medium"> Performance</span>
                                            </div>
                                        </div>
                                        <ArrowLeft className="w-5 h-5 text-gray-400 rotate-180" />
                                    </div>
                                    <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl font-bold text-gray-400">2.</span>
                                            <div>
                                                <span className="text-sm font-medium">Used </span>
                                                <span className="text-sm font-bold">Vehicle Book</span>
                                                <span className="text-sm font-medium"> Value</span>
                                            </div>
                                        </div>
                                        <ArrowLeft className="w-5 h-5 text-gray-400 rotate-180" />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl font-bold text-gray-400">3.</span>
                                            <div>
                                                <span className="text-sm font-medium">Find </span>
                                                <span className="text-sm font-bold">Vehicle Value</span>
                                                <span className="text-sm font-medium"> by VIN</span>
                                            </div>
                                        </div>
                                        <ArrowLeft className="w-5 h-5 text-gray-400 rotate-180" />
                                    </div>
                                </div>
                            </div>

                            {/* Popular Trends */}
                            <div className="text-xs text-gray-500 flex items-center gap-2">
                                <span>🔍 Popular Trends</span>
                            </div>
                        </div>
                    </div>
                </div>
            </article>

            {/* Articles similaires */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Articles similaires</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {Object.values(blogPostsData).slice(0, 3).map((relatedPost) => (
                            <Link
                                key={relatedPost.id}
                                href={`/posts/${relatedPost.slug}`}
                                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                            >
                                <div className="relative h-[200px]">
                                    <Image
                                        src={relatedPost.image}
                                        alt={relatedPost.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-6">
                                    <p className="text-xs font-semibold text-blue-600 mb-2 uppercase">
                                        {relatedPost.category.split('>>')[0].trim()}
                                    </p>
                                    <h3 className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                                        {relatedPost.title}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
