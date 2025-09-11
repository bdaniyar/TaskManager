export interface Todo {
    id: number; // backend returns integer
    text: string;
    completed: boolean;
    createdAt?: string; // optional if backend has not provided yet
    priority: 'low' | 'medium' | 'high';
}

export type TodoFilter = 'all' | 'active' | 'completed';

export interface TodoStats {
    total: number;
    active: number;
    completed: number;
}
