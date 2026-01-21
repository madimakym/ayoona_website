import { API_ROOT } from "@config/global-vars";

export interface Category {
    id: number;
    name: string;
    slug: string;
    description?: string;
    image?: string;
    createdAt?: string;
    updatedAt?: string;
    [k: string]: any;
}

export interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    image: string;
    [k: string]: any;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
}

export type CategoryWithProducts = Category & { products?: Product[] };

// Helpers
const asArray = (json: any) => (Array.isArray(json) ? json : json?.data || []);
const parseTextJSON = (text: string) => {
    if (!text || !text.trim()) return null;
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
};

async function fetchJSON<T>(
    url: string,
    init?: RequestInit & { next?: { revalidate?: number } }
): Promise<T | null> {
    const res = await fetch(url, {
        headers: { Accept: "application/json" },
        next: { revalidate: 300, ...(init?.next || {}) }, // cache 5 min par défaut
        ...init,
    });
    if (!res.ok) return null;
    const text = await res.text();
    return parseTextJSON(text) as T | null;
}


// GET /categories/tree  → PaginatedResponse<Category>
export async function getAllCategories(
    page = 1,
    limit = 10
): Promise<PaginatedResponse<Category>> {
    const url = `${API_ROOT}/categories/tree?per_page=100&page=${page}`;
    const json = await fetchJSON<any>(url);
    if (!json) return { data: [], total: 0, page, limit };
    // si l'API renvoie un tableau simple, on l'adapte
    if (Array.isArray(json)) {
        return { data: json as Category[], total: (json as any[]).length, page, limit };
    }
    return {
        data: json.data ?? [],
        total: json.total ?? (json.data?.length ?? 0),
        page: json.page ?? page,
        limit: json.limit ?? limit,
    };
}

// GET /categories/with-products  → CategoryWithProducts[]
export async function getCategoriesWithProducts(): Promise<CategoryWithProducts[]> {
    const json = await fetchJSON<any>(`${API_ROOT}/categories/with-products`);
    return json ? (asArray(json) as CategoryWithProducts[]) : [];
}

// GET /categories/:id  → Category
export async function getCategoryById(id: number | string): Promise<Category | null> {
    if (id === undefined || id === null) return null;
    const encoded = encodeURIComponent(String(id));
    return fetchJSON<Category>(`${API_ROOT}/categories/${encoded}`);
}

// GET /categories/slug/:slug  → Category
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
    if (!slug) return null;
    const encoded = encodeURIComponent(slug);

    // Try the dedicated slug endpoint first
    const category = await fetchJSON<Category>(`${API_ROOT}/categories/slug/${encoded}`);
    if (category) return category;

    // Fallback to ID endpoint if slug endpoint doesn't work
    return fetchJSON<Category>(`${API_ROOT}/categories/${encoded}`);
}

// GET /categories/users/:userId  → Category[]
export async function getCategoriesByUserId(
    userId: number | string
): Promise<Category[]> {
    if (userId === undefined || userId === null) return [];
    const encoded = encodeURIComponent(String(userId));
    const json = await fetchJSON<any>(`${API_ROOT}/categories/users/${encoded}`);
    return json ? (asArray(json) as Category[]) : [];
}
