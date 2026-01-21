import { LoginCredentials, RegisterData } from "@config/types/user";
import { API_ROOT } from "@config/global-vars";
import { setAuthToken, getAuthToken, clearAuthData } from '@lib/utils/auth-storage';

export const loginUser = async (credentials: LoginCredentials): Promise<any> => {
  try {
    const response = await fetch(`${API_ROOT}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials)
    });

    if (response.ok) {
      const data = await response.json();

      // Sauvegarder le token si présent
      if (data.token) {
        setAuthToken(data.token);
        return {
          success: true,
          message: "Connexion réussie",
          data: data.user,
        };
      }

      return { success: true, message: data.message || "Connexion réussie", data: data.user };
    }

    const errorData = await response.json().catch(() => ({}));
    return {
      success: false,
      message:
        errorData.error?.message ||
        `Erreur ${response.status}: ${response.statusText}` ||
        "Erreur inconnue lors de la connexion",
    };
  } catch (error: any) {
    return {
      success: false,
      message:
        error?.error?.message ||
        "Erreur réseau ou serveur injoignable",
    };
  }
};


export const loginVendor = async (credentials: LoginCredentials): Promise<any> => {
  try {
    const response = await fetch(`${API_ROOT}/auth/vendor/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.access_token) {
        setAuthToken(data.access_token);
        const userInfo = await getCurrentUser();
        return {
          success: true,
          message: "Connexion réussie",
          data: userInfo,
        };
      }
      return { success: true, message: data.message || "Connexion réussie", data };
    }

    const errorData = await response.json().catch(() => ({}));
    return {
      success: false,
      message:
        errorData.message ||
        `Erreur ${response.status}: ${response.statusText}` ||
        "Erreur inconnue lors de la connexion",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur de connexion",
    };
  }
};

export const registerUser = async (userData: RegisterData): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await fetch(`${API_ROOT}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      return { success: false, message: data.message || "Erreur d'inscription" };
    }
    return { success: true, message: "Inscription réussie" };
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur d'inscription",
    };
  }
}

export async function getCurrentUser(): Promise<any> {
  try {
    const token = getAuthToken();
    if (!token) {
      return { success: false, message: "Token manquant" };
    }

    const response = await fetch(`${API_ROOT}/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-cache",
        "Authorization": `Bearer ${token}`
      },
    });

    if (response.ok) {
      return await response.json();
    } else {
      const data = await response.json().catch(() => ({}));
      return { success: false, message: data.message || "Erreur de récupération utilisateur" };
    }

  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur de connexion",
    };
  }
}


export const changePassword = async (payload: { currentPassword: string; newPassword: string }): Promise<any> => {
  try {
    const token = getAuthToken();
    const response = await fetch(`${API_ROOT}/auth/change-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      const errorMessage = data.error?.message || data.message || "Erreur lors du changement de mot de passe";
      // Convertir le tableau en string si nécessaire
      const message = Array.isArray(errorMessage) ? errorMessage.join('\n') : errorMessage;
      return { success: false, message };
    }
    return { success: true, message: "Mot de passe modifié avec succès" };
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur lors du changement de mot de passe",
    };
  }
};

// Fonction pour demander la réinitialisation du mot de passe
export const forgotPassword = async (email: string): Promise<any> => {
  try {
    const response = await fetch(`${API_ROOT}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      return {
        success: true,
        message: data.message || "Si cet email existe, un lien de réinitialisation a été envoyé.",
      };
    }

    return {
      success: false,
      message: data.message || "Erreur lors de la demande de réinitialisation",
    };
  } catch (error: any) {
    console.error("Erreur réseau:", error);
    return {
      success: false,
      message: error?.message || "Erreur réseau ou serveur injoignable",
    };
  }
};

// Fonction pour réinitialiser le mot de passe avec le token
export const resetPassword = async (payload: { token: string; newPassword: string }): Promise<any> => {
  try {
    const response = await fetch(`${API_ROOT}/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      return {
        success: true,
        message: data.message || "Mot de passe réinitialisé avec succès",
      };
    }

    return {
      success: false,
      message: data.message || "Erreur lors de la réinitialisation du mot de passe",
    };
  } catch (error: any) {
    console.error("Erreur réseau:", error);
    return {
      success: false,
      message: error?.message || "Erreur réseau ou serveur injoignable",
    };
  }
};

// Fonction pour activer un compte avec le token
export const activateAccount = async (token: string): Promise<any> => {
  try {
    const response = await fetch(`${API_ROOT}/auth/activate-account`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      return {
        success: true,
        message: data.message || "Compte activé avec succès",
      };
    }

    return {
      success: false,
      message: data.message || "Erreur lors de l'activation du compte",
    };
  } catch (error: any) {
    console.error("Erreur réseau:", error);
    return {
      success: false,
      message: error?.message || "Erreur réseau ou serveur injoignable",
    };
  }
};

// Fonction pour renvoyer l'email d'activation
export const resendActivationEmail = async (email: string): Promise<any> => {
  try {
    const response = await fetch(`${API_ROOT}/auth/resend-activation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      return {
        success: true,
        message: data.message || "Si cet email existe, un nouveau lien d'activation a été envoyé.",
      };
    }

    return {
      success: false,
      message: data.message || "Erreur lors du renvoi de l'email",
    };
  } catch (error: any) {
    console.error("Erreur réseau:", error);
    return {
      success: false,
      message: error?.message || "Erreur réseau ou serveur injoignable",
    };
  }
};

// Fonction de logout
// export const logoutUser = async (): Promise<{ success: boolean; message: string }> => {
//   try {
//     const token = getAuthToken();
//     const response = await fetch(`${API_ROOT}/auth/logout`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${token}`
//       },
//     });

//     if (!response.ok) {
//       const data = await response.json().catch(() => ({}));
//       clearAuthData(); // Nettoyer même en cas d'erreur
//       return { success: false, message: data.message || "Erreur lors de la déconnexion" };
//     }

//     // Supprimer le token du localStorage
//     clearAuthData();

//     return { success: true, message: "Déconnexion réussie" };
//   } catch (error: any) {
//     // Même en cas d'erreur, on nettoie le token côté client
//     clearAuthData();

//     return {
//       success: false,
//       message: error.response?.data?.message || "Erreur lors de la déconnexion",
//     };
//   }
// };
