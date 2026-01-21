import { API_ROOT } from "@config/global-vars";

export interface UploadResponse {
    success: boolean;
    data?: { filename: string; url: string; path: string };
    message?: string;
    error?: string;
}

export const uploadFile = async (
    file: File,
    options?: { token?: string; fieldName?: string; extra?: Record<string, string>; csrfToken?: string }
): Promise<UploadResponse> => {
    try {
        const formData = new FormData();
        formData.append(options?.fieldName ?? "file", file);

        if (options?.extra) {
            Object.entries(options.extra).forEach(([k, v]) => formData.append(k, v));
        }

        const response = await fetch(`${API_ROOT}/uploads`, {
            method: "POST",
            body: formData
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            return {
                success: false,
                error: data?.message || "Erreur lors de l'upload du fichier",
            };
        }

        return {
            success: true,
            data,
            message: "Fichier uploadé avec succès",
        };
    } catch (error) {
        console.error("Erreur lors de l'upload:", error);
        return { success: false, error: "Erreur réseau. Veuillez réessayer." };
    }
};
