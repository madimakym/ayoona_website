export interface Commune {
    id: number;
    name: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    departmentId: number;
}

export interface Department {
    id: number;
    name: string;
    code: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    communes: Commune[];
}