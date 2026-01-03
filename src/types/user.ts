export interface User {
    id: number;
    email: string;
    fullName: string;
    address?: string;
    phoneNumber?: string;
    role: "USER" | "ADMIN";
    createdAt: string;
    updatedAt: string;
}

export interface AuthRequest {
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    email: string;
    fullName: string;
    role: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    fullName: string;
    address?: string;
    phoneNumber?: string;
}