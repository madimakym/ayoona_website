'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@config/types/user';
import { API_ROOT } from '@config/global-vars';
import { useRouter } from 'next/navigation';
import { getAuthHeaders, isAuthenticated, clearAuthData } from '@lib/utils/auth-storage';

interface UserContextType {
    user: User | null;
    setUser: (user: User | null) => void;
    isLoading: boolean;
    logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            // Vérifier d'abord si un token existe
            if (!isAuthenticated()) {
                setUser(null);
                setIsLoading(false);
                return;
            }

            const response = await fetch(`${API_ROOT}/auth/me`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    ...getAuthHeaders(),
                },
            });

            if (response.ok) {
                const userData = await response.json();
                setUser(userData);
            } else if (response.status === 401) {
                // Token invalide ou expiré
                console.warn('Token invalide ou expiré, nettoyage des données');
                clearAuthData();
                setUser(null);
            } else {
                // Autre erreur
                setUser(null);
            }
        } catch (error) {
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        router.push('/');
        clearAuthData();
        setUser(null);
    };

    return (
        <UserContext.Provider value={{ user, setUser, isLoading, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}