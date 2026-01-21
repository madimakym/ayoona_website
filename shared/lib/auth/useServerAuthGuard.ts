import { redirect } from "next/navigation";
import { jwtVerify, createRemoteJWKSet } from "jose";

type Options = {
    redirectTo?: string;
    issuer?: string;
    audience?: string;
    jwksUrl?: string;     // si tu vérifies en RS256 via JWKS
    clockTolerance?: number; // en secondes (latence d’horloge)
};

/**
 * Récupère le token depuis le localStorage côté client
 */
function getTokenFromLocalStorage(): string | null {
    if (typeof window === 'undefined') {
        return null; // Côté serveur, pas d'accès au localStorage
    }
    return localStorage.getItem('token');
}

/**
 * À utiliser **côté serveur** (RSC, layout, route handler, etc.)
 * - Reçoit le token ou le récupère depuis localStorage côté client
 * - Vérifie signature + exp/nbf (géré par jose)
 * - Redirige si absent/invalid/expiré
 */
export async function useServerAuthGuard(
    token?: string | undefined | null,
    {
        redirectTo = "/",
        issuer,
        audience,
        jwksUrl = process.env.JWKS_URL,
        clockTolerance = 0,
    }: Options = {}
) {
    // Si pas de token fourni, essayer de le récupérer depuis localStorage
    const authToken = token || getTokenFromLocalStorage();
    
    if (!authToken) redirect(redirectTo);

    try {
        if (jwksUrl) {
            // Vérif via JWKS (RSA/EC) — recommandé en prod
            const JWKS = createRemoteJWKSet(new URL(jwksUrl));
            await jwtVerify(authToken, JWKS, { issuer, audience, clockTolerance });
        } else {
            // Vérif via secret partagé (HS256)
            const secret = process.env.JWT_SECRET;
            if (!secret) throw new Error("JWT_SECRET manquant");
            const key = new TextEncoder().encode(secret);
            await jwtVerify(authToken, key, { issuer, audience, clockTolerance });
        }
        // 👉 Pas besoin de re-check payload.exp: jwtVerify le fait déjà.
    } catch {
        redirect(redirectTo);
    }
}

/**
 * Hook côté client pour vérifier l'authentification
 * Utilise uniquement le localStorage
 */
export function useClientAuthGuard(redirectTo: string = "/auth") {
    if (typeof window === 'undefined') return; // Pas côté serveur
    
    const token = getTokenFromLocalStorage();
    if (!token) {
        window.location.href = redirectTo;
        return;
    }
    
    // Vérification basique côté client (sans vérifier la signature)
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const now = Math.floor(Date.now() / 1000);
        
        if (payload.exp && payload.exp < now) {
            localStorage.removeItem('token');
            window.location.href = redirectTo;
        }
    } catch {
        localStorage.removeItem('token');
        window.location.href = redirectTo;
    }
}

/**
 * Hook React côté client pour vérifier l'authentification
 * À utiliser dans les composants React
 */
export function useAuth() {
    if (typeof window === 'undefined') return null;
    
    const token = getTokenFromLocalStorage();
    if (!token) return null;
    
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const now = Math.floor(Date.now() / 1000);
        
        if (payload.exp && payload.exp < now) {
            localStorage.removeItem('token');
            return null;
        }
        
        return {
            token,
            user: payload,
            isAuthenticated: true
        };
    } catch {
        localStorage.removeItem('token');
        return null;
    }
}