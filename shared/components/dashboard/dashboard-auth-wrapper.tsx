'use client';
import { useUser } from "@lib/contexts/user-context";
import { Spinner } from "@heroui/spinner";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { isAuthenticated, clearAuthData } from "@lib/utils/auth-storage";

interface DashboardAuthWrapperProps {
    children: React.ReactNode;
    requiredRole?: string; // Optionnel: pour restreindre par rôle
}

export default function DashboardAuthWrapper({ children, requiredRole }: DashboardAuthWrapperProps) {
    const { user, isLoading } = useUser() as { user: { role: string } | null, isLoading: boolean };
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            // Vérifier d'abord si un token existe
            if (!isAuthenticated()) {
                // Pas de token, rediriger immédiatement
                router.push("/");
                return;
            }

            // Attendre que le UserContext finisse de charger
            if (isLoading) {
                return;
            }

            // Si le chargement est terminé mais pas d'utilisateur, token invalide
            if (!user) {
                // Token invalide ou expiré, nettoyer et rediriger
                clearAuthData();
                router.push("/");
                return;
            }

            // Vérifier le rôle si nécessaire
            if (requiredRole && user.role !== requiredRole) {
                router.push("/");
                return;
            }

            setIsChecking(false);
        };

        checkAuth();
    }, [user, router, isLoading, requiredRole]);

    // Afficher le spinner pendant la vérification
    if (isLoading || isChecking) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Spinner size="lg" />
            </div>
        );
    }

    // Si pas d'utilisateur, ne rien afficher (la redirection est en cours)
    if (!user) {
        return null;
    }

    return <>{children}</>;
}