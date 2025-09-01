import axios from 'axios';
import { Todo } from '../types/todo';

// Базовая настройка API
const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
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
    getTodos: async (): Promise<Todo[]> => {
        const response = await api.get('/todos');
        return response.data;
    },

    // Создать новую задачу
    createTodo: async (text: string, priority: 'low' | 'medium' | 'high' = 'medium'): Promise<Todo> => {
        const response = await api.post('/todos', { text, priority });
        return response.data;
    },

    // Обновить задачу
    updateTodo: async (id: string, updates: Partial<Todo>): Promise<Todo> => {
        const response = await api.put(`/todos/${id}`, updates);
        return response.data;
    },

    // Отметить задачу как выполненную/невыполненную
    toggleTodo: async (id: string): Promise<Todo> => {
        const response = await api.patch(`/todos/${id}/toggle`);
        return response.data;
    },

    // Удалить задачу
    deleteTodo: async (id: string): Promise<void> => {
        await api.delete(`/todos/${id}`);
    },

    // Обновить приоритет задачи
    updatePriority: async (id: string, priority: 'low' | 'medium' | 'high'): Promise<Todo> => {
        const response = await api.patch(`/todos/${id}/priority`, { priority });
        return response.data;
    },

    // Удалить все завершенные задачи
    clearCompleted: async (): Promise<void> => {
        await api.delete('/todos/completed');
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
