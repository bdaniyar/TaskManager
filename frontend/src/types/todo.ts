export interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: string;
    priority: 'low' | 'medium' | 'high';
}

export type TodoFilter = 'all' | 'active' | 'completed';

export interface TodoStats {
    total: number;
    active: number;
    completed: number;
}
