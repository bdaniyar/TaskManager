import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Check,
    Trash2,
    Edit3,
    Save,
    X,
    Circle,
    ArrowUp,
    Minus,
    ArrowDown
} from 'lucide-react';
import { Todo } from '../types/todo';
import './TodoItem.css';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEdit: (id: number, newText: string) => void;
    onUpdatePriority: (id: number, priority: 'low' | 'medium' | 'high') => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
    todo,
    onToggle,
    onDelete,
    onEdit,
    onUpdatePriority,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleEdit = () => {
        if (editText.trim() && editText !== todo.text) {
            onEdit(todo.id, editText.trim());
        }
        setIsEditing(false);
        setEditText(todo.text);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setEditText(todo.text);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleEdit();
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    };

    const getPriorityIcon = (priority: string) => {
        switch (priority) {
            case 'high':
                return <ArrowUp size={16} />;
            case 'medium':
                return <Minus size={16} />;
            case 'low':
                return <ArrowDown size={16} />;
            default:
                return <Minus size={16} />;
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high':
                return '#ff4757';
            case 'medium':
                return '#ffa502';
            case 'low':
                return '#2ed573';
            default:
                return '#ffa502';
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <motion.div
            className={`todo-item ${todo.completed ? 'completed' : ''}`}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
        >
            <div className="todo-content">
                <div className="todo-main">
                    <motion.button
                        className="toggle-btn"
                        onClick={() => onToggle(todo.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        {todo.completed ? (
                            <Check size={20} className="check-icon" />
                        ) : (
                            <Circle size={20} className="circle-icon" />
                        )}
                    </motion.button>

                    <div className="todo-text-container">
                        {isEditing ? (
                            <div className="edit-container">
                                <input
                                    type="text"
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                    onKeyDown={handleKeyPress}
                                    className="edit-input"
                                    autoFocus
                                    maxLength={200}
                                />
                                <div className="edit-actions">
                                    <motion.button
                                        onClick={handleEdit}
                                        className="save-btn"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        disabled={!editText.trim()}
                                    >
                                        <Save size={16} />
                                    </motion.button>
                                    <motion.button
                                        onClick={handleCancel}
                                        className="cancel-btn"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <X size={16} />
                                    </motion.button>
                                </div>
                            </div>
                        ) : (
                            <div className="todo-info">
                                <span className="todo-text">{todo.text}</span>
                                <div className="todo-meta">
                                    {todo.createdAt && <span className="todo-date">{formatDate(todo.createdAt)}</span>}
                                    <div
                                        className="priority-badge"
                                        style={{ backgroundColor: getPriorityColor(todo.priority) }}
                                    >
                                        {getPriorityIcon(todo.priority)}
                                        <span className="priority-text">
                                            {todo.priority === 'high' ? 'Высокий' :
                                                todo.priority === 'medium' ? 'Средний' : 'Низкий'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {!isEditing && (
                    <div className="todo-actions">
                        <div className="priority-controls">
                            <motion.button
                                onClick={() => onUpdatePriority(todo.id, 'high')}
                                className={`priority-btn high ${todo.priority === 'high' ? 'active' : ''}`}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                title="Высокий приоритет"
                            >
                                <ArrowUp size={14} />
                            </motion.button>
                            <motion.button
                                onClick={() => onUpdatePriority(todo.id, 'medium')}
                                className={`priority-btn medium ${todo.priority === 'medium' ? 'active' : ''}`}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                title="Средний приоритет"
                            >
                                <Minus size={14} />
                            </motion.button>
                            <motion.button
                                onClick={() => onUpdatePriority(todo.id, 'low')}
                                className={`priority-btn low ${todo.priority === 'low' ? 'active' : ''}`}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                title="Низкий приоритет"
                            >
                                <ArrowDown size={14} />
                            </motion.button>
                        </div>

                        <div className="action-buttons">
                            <motion.button
                                onClick={() => setIsEditing(true)}
                                className="edit-btn"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                disabled={todo.completed}
                            >
                                <Edit3 size={16} />
                            </motion.button>
                            <motion.button
                                onClick={() => onDelete(todo.id)}
                                className="delete-btn"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <Trash2 size={16} />
                            </motion.button>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};
