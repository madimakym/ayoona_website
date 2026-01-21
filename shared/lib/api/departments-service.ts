import { API_ROOT } from "@config/global-vars";

export async function getDepartments(): Promise<any> {
  try {
    const response = await fetch(`${API_ROOT}/departments/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      return await response.json();
    } else {
      const data = await response.json().catch(() => ({}));
      return { success: false, message: data.message || "Erreur de récupération des départements" };
    }

  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur de connexion",
    };
  }
}


