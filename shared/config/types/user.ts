export interface User {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    display_name: string;
    username: string;
    avatar: string;
    role: 'customer' | 'admin' | string;

    billing: UserBilling;
    shipping: UserShipping;

    latitude: number | null;
    longitude: number | null;
    isPayingCustomer: boolean;
}

export interface UserBilling {
    first_name: string;
    last_name: string;
    company: string;
    address_1: string;
    address_2: string;
    city: string;
    postcode: string;
    country: string;
    state: string;
    email: string;
    phone: string;
}

export interface UserShipping {
    first_name: string;
    last_name: string;
    company: string;
    address_1: string;
    address_2: string;
    city: string;
    postcode: string;
    country: string;
    state: string;
    phone: string;
}


export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    phone?: string;
    role?: string;
}

export interface AuthResponse {
    code: number;
    message: string;
    user?: User;
}