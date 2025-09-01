import React from 'react';
import { motion } from 'framer-motion';
import { Download, Upload } from 'lucide-react';
import { Todo } from '../types/todo';
import './DataManager.css';

interface DataManagerProps {
    todos: Todo[];
    onImport: (todos: Todo[]) => void;
}

export const DataManager: React.FC<DataManagerProps> = ({ todos, onImport }) => {
    const exportTodos = () => {
        const dataStr = JSON.stringify(todos, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `todos-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedTodos = JSON.parse(e.target?.result as string);
                if (Array.isArray(importedTodos)) {
                    onImport(importedTodos);
                } else {
                    alert('Неверный формат файла');
                }
            } catch (error) {
                alert('Ошибка при чтении файла');
            }
        };
        reader.readAsText(file);

        // Сброс значения input
        event.target.value = '';
    };

    return (
        <div className="data-manager">
            <motion.button
                onClick={exportTodos}
                className="data-btn export-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={todos.length === 0}
            >
                <Download size={16} />
                Экспорт
            </motion.button>

            <motion.label
                className="data-btn import-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <Upload size={16} />
                Импорт
                <input
                    type="file"
                    accept=".json"
                    onChange={handleImport}
                    className="import-input"
                />
            </motion.label>
        </div>
    );
};
