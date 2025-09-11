import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TodoItem } from './TodoItem';
import { Todo } from '../types/todo';
import './TodoList.css';

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEdit: (id: number, newText: string) => void;
    onUpdatePriority: (id: number, priority: 'low' | 'medium' | 'high') => void;
}

export const TodoList: React.FC<TodoListProps> = ({
    todos,
    onToggle,
    onDelete,
    onEdit,
    onUpdatePriority,
}) => {
    if (todos.length === 0) {
        return (
            <motion.div
                className="empty-state"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="empty-content">
                    <div className="empty-icon">📝</div>
                    <h3>Нет задач</h3>
                    <p>Добавьте новую задачу, чтобы начать организовывать свое время</p>
                </div>
            </motion.div>
        );
    }

    // Сортировка задач: активные сначала, затем по приоритету
    const sortedTodos = [...todos].sort((a, b) => {
        // Сначала активные задачи
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }

        // Затем по приоритету
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

    return (
        <motion.div
            className="todo-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
        >
            <AnimatePresence mode="popLayout">
                {sortedTodos.map((todo) => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        onToggle={(id: number) => onToggle(id)}
                        onDelete={(id: number) => onDelete(id)}
                        onEdit={(id: number, newText: string) => onEdit(id, newText)}
                        onUpdatePriority={(id: number, p) => onUpdatePriority(id, p)}
                    />
                ))}
            </AnimatePresence>
        </motion.div>
    );
};
