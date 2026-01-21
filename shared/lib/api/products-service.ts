import { API_ROOT } from "@config/global-vars";

export type Product = {
    id: number;
    name: string;
    slug: string;
    price: number;
    description: string;
    image: string;
    stock: number;
    categoryId?: number;
    [k: string]: any;
};

export type Category = {
    id: number;
    name: string;
    slug: string;
    description?: string;
    image?: string;
};

const asArray = (json: any) => (Array.isArray(json) ? json : json?.data || []);
const asObject = (text: string) => {
    if (!text || !text.trim()) return null;
    try { return JSON.parse(text); } catch { return null; }
};

const fetchJSON = async <T>(
    url: string,
    init?: RequestInit & { next?: { revalidate?: number } }
): Promise<T | null> => {
    const res = await fetch(url, {
        credentials: "include",
        headers: { Accept: "application/json" },
        next: { revalidate: 300, ...(init?.next || {}) }, // Cache 5 min par défaut
        ...init,
    });
    if (!res.ok) return null;
    const text = await res.text();
    return asObject(text) as T | null;
};

// GET /products
export async function getProducts(limit?: number): Promise<Product[]> {
    const url = `${API_ROOT}/products${limit ? `?limit=${limit}` : ""}`;
    const json = await fetchJSON<any>(url);
    return json ? asArray(json) : [];
}

// GET /products/:idOrSlug
export async function getProduct(idOrSlug: string | number): Promise<Product | null> {
    if (idOrSlug === undefined || idOrSlug === null) return null;
    const encoded = encodeURIComponent(String(idOrSlug));
    return fetchJSON<Product>(`${API_ROOT}/products/${encoded}`);
}

// GET /products/slug/:slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
    if (!slug) return null;
    const encoded = encodeURIComponent(slug);

    // Try the dedicated slug endpoint first
    const product = await fetchJSON<Product>(`${API_ROOT}/products/slug/${encoded}`);
    if (product) return product;

    // Fallback to ID endpoint if slug endpoint doesn't work
    return fetchJSON<Product>(`${API_ROOT}/products/${encoded}`);
}

// GET /products/users/:userId
export async function getProductsByUserId(userId: string | number): Promise<Product[]> {
    if (userId === undefined || userId === null) return [];
    const encoded = encodeURIComponent(String(userId));
    const json = await fetchJSON<any>(`${API_ROOT}/products/by-user-id/${encoded}`);
    return json ? asArray(json) : [];
}

// GET /products/by-category?category=:idOrSlug
export async function getProductsByCategoryId(idOrSlug: string | number): Promise<Product[]> {
    if (idOrSlug === undefined || idOrSlug === null) return [];
    const encoded = encodeURIComponent(String(idOrSlug));
    const json = await fetchJSON<any>(`${API_ROOT}/products/by-category?category=${encoded}`);
    return json ? asArray(json) : [];
}

// GET /products/by-user/:idOrSlug
export async function getProductsByUserSlug(idOrSlug: string | number): Promise<Product[]> {
    if (idOrSlug === undefined || idOrSlug === null) return [];
    const encoded = encodeURIComponent(String(idOrSlug));
    const json = await fetchJSON<any>(`${API_ROOT}/products/by-user/${encoded}`);
    return json ? asArray(json) : [];
}


/** Optionnel: catégories si besoin */
export async function getCategories(): Promise<Category[]> {
    const json = await fetchJSON<any>(`${API_ROOT}/categories`);
    return json ? asArray(json) : [];
}

export async function createProduct(productData: any): Promise<Product> {
    const response = await fetch(`${API_ROOT}/products`, {
        credentials: "include",
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
    });

    if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = 'Erreur lors de la création du produit';

        try {
            const errorJson = JSON.parse(errorText);
            errorMessage = errorJson.message || errorMessage;
        } catch { }
        throw new Error(errorMessage);
    }

    const result = await response.json();
    return result;
}

// PUT /products/:id - Mettre à jour un produit
export async function updateProduct(id: string | number, productData: {
    name?: string;
    description?: string;
    price?: number;
    promoPrice?: number;
    stock?: number;
    categoryId?: number;
    isActive?: boolean;
    image?: string | null;
    images?: string[]; // Support pour plusieurs images
}): Promise<Product> {
    const response = await fetch(`${API_ROOT}/products/${id}`, {
        credentials: "include",
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
    });

    if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = 'Erreur lors de la modification du produit';

        try {
            const errorJson = JSON.parse(errorText);
            errorMessage = errorJson.message || errorMessage;
        } catch { }

        throw new Error(errorMessage);
    }

    const result = await response.json();
    return result;
}

// DELETE /products/:id - Supprimer un produit
export async function deleteProduct(id: string | number): Promise<void> {
    const response = await fetch(`${API_ROOT}/products/${id}`, {
        credentials: "include",
        method: 'DELETE',
    });

    if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = 'Erreur lors de la suppression du produit';

        try {
            const errorJson = JSON.parse(errorText);
            errorMessage = errorJson.message || errorMessage;
        } catch {
        }

        throw new Error(errorMessage);
    }
}
