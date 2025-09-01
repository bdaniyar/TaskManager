import React from 'react';
import { motion } from 'framer-motion';
import { TodoFilter } from '../types/todo';
import './FilterButtons.css';

interface FilterButtonsProps {
    currentFilter: TodoFilter;
    onFilterChange: (filter: TodoFilter) => void;
}

const filters: { key: TodoFilter; label: string }[] = [
    { key: 'all', label: 'Все' },
    { key: 'active', label: 'Активные' },
    { key: 'completed', label: 'Завершенные' },
];

export const FilterButtons: React.FC<FilterButtonsProps> = ({
    currentFilter,
    onFilterChange,
}) => {
    return (
        <motion.div
            className="filter-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div className="filter-container">
                {filters.map((filter) => (
                    <motion.button
                        key={filter.key}
                        className={`filter-btn ${currentFilter === filter.key ? 'active' : ''}`}
                        onClick={() => onFilterChange(filter.key)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {filter.label}
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
};
