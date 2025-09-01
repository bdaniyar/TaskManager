import React, { useState, useEffect } from 'react';
import { TodoList } from './components/TodoList';
import { AddTodoForm } from './components/AddTodoForm';
import { FilterButtons } from './components/FilterButtons';
import { Stats } from './components/Stats';
import { Header } from './components/Header';
import { ThemeProvider } from './contexts/ThemeContext';
import { Todo, TodoFilter } from './types/todo';
import './App.css';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');

  // Загрузка todos из localStorage при загрузке приложения
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Сохранение todos в localStorage при изменении
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium'
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const updateTodoPriority = (id: string, priority: 'low' | 'medium' | 'high') => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, priority } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const importTodos = (importedTodos: Todo[]) => {
    // Валидация импортированных данных
    const validTodos = importedTodos.filter(todo =>
      todo.id &&
      todo.text &&
      typeof todo.completed === 'boolean' &&
      todo.createdAt &&
      ['low', 'medium', 'high'].includes(todo.priority)
    );

    if (validTodos.length !== importedTodos.length) {
      alert(`Импортировано ${validTodos.length} из ${importedTodos.length} задач. Некоторые задачи имели неверный формат.`);
    }

    // Объединяем с существующими задачами, избегая дубликатов
    const existingIds = new Set(todos.map(todo => todo.id));
    const newTodos = validTodos.filter(todo => !existingIds.has(todo.id));

    setTodos([...todos, ...newTodos]);

    if (newTodos.length > 0) {
      alert(`Успешно импортировано ${newTodos.length} новых задач!`);
    } else {
      alert('Все задачи из файла уже существуют.');
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        <div className="container">
          <AddTodoForm onAdd={addTodo} />
          <Stats todos={todos} onClearCompleted={clearCompleted} onImportTodos={importTodos} />
          <FilterButtons
            currentFilter={filter}
            onFilterChange={setFilter}
          />
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
            onUpdatePriority={updateTodoPriority}
          />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
