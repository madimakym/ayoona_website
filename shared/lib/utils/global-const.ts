import { API_ROOT } from "@config/global-vars";

export type ImageSource = string | { src?: string; alt?: string } | null | undefined;

export const getImageSrc = (image: ImageSource): string | null => {
    if (!image) return null;

    if (typeof image === 'string') {
        return `${API_ROOT}/uploads/${image}`;
    }

    if (typeof image === 'object' && image && 'src' in image) {
        return image.src || null;
    }

    return null;
};
