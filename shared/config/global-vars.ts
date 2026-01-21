import { ca } from "date-fns/locale";

export const API_ROOT = process.env.NEXT_PUBLIC_API_URL;


export const getHeaders = () => {
    const token = localStorage.getItem('authToken');
    const headers: HeadersInit = { 'Content-Type': 'application/json' };
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }
    return headers;
};

export const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('fr-FR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    }).format(new Date(dateString));
};

export const getStatusColor = (status: string) => {
    switch (status) {
        case 'pending':
            return 'warning';
        case 'processing':
            return 'primary';
        case 'delivered':
            return 'success';
        case 'cancelled':
            return 'danger';
        case 'refunded':
            return 'info';
        default:
            return 'default';
    }
};

export const getStatusText = (status: string) => {
    switch (status) {
        case 'pending':
            return 'En attente';
        case 'processing':
            return 'En cours';
        case 'delivered':
            return 'Livrée';
        case 'cancelled':
            return 'Annulée';
        case 'refunded':
            return 'Remboursée';
        default:
            return status;
    }
};


export const formatPrice = (price: string) => {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XOF',
        minimumFractionDigits: 0,
    }).format(Number(price)).replace('XOF', 'FCFA');
};