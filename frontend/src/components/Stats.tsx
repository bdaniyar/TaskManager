import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Circle, Trash2 } from 'lucide-react';
import { DataManager } from './DataManager';
import { Todo } from '../types/todo';
import './Stats.css';

interface StatsProps {
    todos: Todo[];
    onClearCompleted: () => void;
    onImportTodos: (todos: Todo[]) => void;
}

export const Stats: React.FC<StatsProps> = ({ todos, onClearCompleted, onImportTodos }) => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;

    const completedPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return (
        <motion.div
            className="stats"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
            <div className="stats-grid">
                <div className="stat-item">
                    <div className="stat-icon total">
                        <Circle size={24} />
                    </div>
                    <div className="stat-content">
                        <span className="stat-number">{total}</span>
                        <span className="stat-label">Всего задач</span>
                    </div>
                </div>

                <div className="stat-item">
                    <div className="stat-icon active">
                        <Circle size={24} />
                    </div>
                    <div className="stat-content">
                        <span className="stat-number">{active}</span>
                        <span className="stat-label">Активных</span>
                    </div>
                </div>

                <div className="stat-item">
                    <div className="stat-icon completed">
                        <CheckCircle size={24} />
                    </div>
                    <div className="stat-content">
                        <span className="stat-number">{completed}</span>
                        <span className="stat-label">Завершено</span>
                    </div>
                </div>

                <div className="stat-item progress-item">
                    <div className="progress-content">
                        <span className="progress-label">Прогресс</span>
                        <div className="progress-bar">
                            <motion.div
                                className="progress-fill"
                                initial={{ width: 0 }}
                                animate={{ width: `${completedPercentage}%` }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                            />
                        </div>
                        <span className="progress-percentage">{completedPercentage}%</span>
                    </div>
                </div>
            </div>

            {completed > 0 && (
                <motion.button
                    className="clear-completed-btn"
                    onClick={onClearCompleted}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <Trash2 size={16} />
                    Очистить завершенные
                </motion.button>
            )}

            <DataManager todos={todos} onImport={onImportTodos} />
        </motion.div>
    );
};
