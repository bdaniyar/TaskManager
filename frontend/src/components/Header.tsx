import React from 'react';
import { CheckSquare } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import './Header.css';

export const Header: React.FC = () => {
    return (
        <header className="header">
            <ThemeToggle />
            <div className="header-content">
                <div className="header-title">
                    <CheckSquare className="header-icon" size={32} />
                    <h1>Task Manager</h1>
                </div>
                <p className="header-subtitle">Организуй свои задачи эффективно</p>
            </div>
        </header>
    );
};
