// src/lib/auth.ts

// Change COST_KEY to TOKEN_KEY
const TOKEN_KEY = "accessToken";

// Make sure you are using the same key name in the functions

export function saveToken(token: string) {
    if (typeof window !== 'undefined') {
        localStorage.setItem(TOKEN_KEY, token); // Using TOKEN_KEY
    }
}

export function getToken(): string | null {
    if (typeof window !== 'undefined') {
        return localStorage.getItem(TOKEN_KEY); // Using TOKEN_KEY
    }
    return null;
}

export function logoutUser() {
    if (typeof window !== 'undefined') {
        localStorage.removeItem(TOKEN_KEY); // Using TOKEN_KEY
    }
}