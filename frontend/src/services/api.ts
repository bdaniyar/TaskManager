import axios from 'axios';
import { Todo } from '../types/todo';

// Базовая настройка API
const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Интерсепторы для обработки ошибок
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);

// API методы для работы с задачами
export const todoAPI = {
    // Получить все задачи
    getTodos: async (filter: 'all' | 'active' | 'completed' = 'all'): Promise<Todo[]> => {
        const response = await api.get(`/api/todos/all`, { params: { status: filter } });
        return response.data.map((t: any) => ({
            id: t.id,
            text: t.text,
            completed: t.completed,
            createdAt: t.created_at || t.createdAt,
            priority: t.priority,
        }));
    },

    // Создать новую задачу
    createTodo: async (text: string, priority: 'low' | 'medium' | 'high' = 'medium'): Promise<Todo> => {
        const response = await api.post('/api/todos/create', { text, priority });
        const t = response.data;
        return { id: t.id, text: t.text, completed: t.completed, createdAt: t.created_at, priority: t.priority };
    },

    // Обновить задачу (частичное обновление через наш PUT /update/{id})
    updateTodo: async (id: string, updates: Partial<Todo>): Promise<Todo> => {
        const payload: any = {};
        if (updates.text !== undefined) payload.text = updates.text;
        if (updates.completed !== undefined) payload.completed = updates.completed;
        if (updates.priority !== undefined) payload.priority = updates.priority;
        const response = await api.put(`/api/todos/update/${id}`, payload);
        const t = response.data;
        return { id: t.id, text: t.text, completed: t.completed, createdAt: t.created_at, priority: t.priority };
    },

    // Отметить задачу как выполненную/невыполненную
    toggleTodo: async (id: string): Promise<Todo> => {
        const response = await api.patch(`/api/todos/${id}/toggle`);
        const t = response.data;
        return { id: t.id, text: t.text, completed: t.completed, createdAt: t.created_at, priority: t.priority };
    },

    // Удалить задачу
    deleteTodo: async (id: string): Promise<void> => {
        await api.delete(`/api/todos/${id}`);
    },

    // Обновить приоритет задачи
    updatePriority: async (id: string, priority: 'low' | 'medium' | 'high'): Promise<Todo> => {
        const response = await api.patch(`/api/todos/${id}/priority`, { priority });
        const t = response.data;
        return { id: t.id, text: t.text, completed: t.completed, createdAt: t.created_at, priority: t.priority };
    },

    // Удалить все завершенные задачи
    clearCompleted: async (): Promise<void> => {
        await api.delete('/api/todos/completed');
    },

    // Экспортировать задачи
    exportTodos: async (): Promise<Todo[]> => {
        const response = await api.get('/api/todos/export');
        return response.data.map((t: any) => ({
            id: t.id,
            text: t.text,
            completed: t.completed,
            createdAt: t.created_at || t.createdAt,
            priority: t.priority,
        }));
    },

    // Импортировать задачи
    importTodos: async (items: any[]): Promise<Todo[]> => {
        const payload = items.map(it => ({
            text: it.text,
            priority: it.priority || 'medium',
            completed: !!it.completed,
            created_at: it.createdAt || it.created_at || null,
            completed_at: it.completed_at || null,
        }));
        const response = await api.post('/api/todos/import', payload);
        return response.data.map((t: any) => ({
            id: t.id,
            text: t.text,
            completed: t.completed,
            createdAt: t.created_at || t.createdAt,
            priority: t.priority,
        }));
    },
};

// Вспомогательная функция для обработки ошибок API
export const handleApiError = (error: any) => {
    if (error.response) {
        // Сервер ответил с ошибкой
        console.error('Server Error:', error.response.data);
        return error.response.data.message || 'Ошибка сервера';
    } else if (error.request) {
        // Запрос был отправлен, но ответа не получено
        console.error('Network Error:', error.request);
        return 'Ошибка сети. Проверьте подключение к интернету.';
    } else {
        // Другая ошибка
        console.error('Error:', error.message);
        return 'Произошла неожиданная ошибка';
    }
};

export default api;
