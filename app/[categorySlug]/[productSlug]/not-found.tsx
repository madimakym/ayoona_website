import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="text-3xl font-bold mb-4">Page non trouvée</h1>
      <p className="text-gray-600 mb-8">Le produit que vous recherchez n'existe pas ou a été retiré.</p>
      <Link 
        href="/" 
        className="bg-black text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
      >
        Retour à l'accueil
      </Link>
    </div>
  );
}