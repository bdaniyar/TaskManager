import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import './AddTodoForm.css';

interface AddTodoFormProps {
    onAdd: (text: string) => void;
}

export const AddTodoForm: React.FC<AddTodoFormProps> = ({ onAdd }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text.trim());
            setText('');
        }
    };

    return (
        <motion.div
            className="add-todo-form"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <form onSubmit={handleSubmit} className="form">
                <div className="input-group">
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Что нужно сделать?"
                        className="todo-input"
                        maxLength={200}
                    />
                    <motion.button
                        type="submit"
                        className="add-button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={!text.trim()}
                    >
                        <Plus size={20} />
                        Добавить
                    </motion.button>
                </div>
            </form>
        </motion.div>
    );
};
