import React, { useState, useEffect } from 'react';
import { TodoList } from './components/TodoList';
import { AddTodoForm } from './components/AddTodoForm';
import { FilterButtons } from './components/FilterButtons';
import { Stats } from './components/Stats';
import { Header } from './components/Header';
import { ThemeProvider } from './contexts/ThemeContext';
import { Todo, TodoFilter } from './types/todo';
import { todoAPI } from './services/api';
import './App.css';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch todos from backend
  const fetchTodos = async (currentFilter: TodoFilter = filter) => {
    try {
      setLoading(true);
      const data = await todoAPI.getTodos(currentFilter);
      setTodos(data);
      setError(null);
    } catch (e) {
      console.error('Ошибка загрузки задач:', e);
      setError('Не удалось загрузить задачи');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchTodos(filter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const addTodo = async (text: string) => {
    try {
      const newTodo = await todoAPI.createTodo(text, 'medium');
      setTodos((prev) => [...prev, newTodo]);
    } catch (e) {
      console.error('Ошибка создания задачи:', e);
      alert('Ошибка при создании задачи');
    }
  };

  const toggleTodo = async (id: number) => {
    try {
      const updated = await todoAPI.toggleTodo(String(id));
      setTodos(prev => prev.map(t => t.id === id ? updated : t));
    } catch (e) {
      console.error('Ошибка переключения задачи:', e);
    }
  };

  const deleteTodo = async (id: number) => {
    const prev = todos;
    setTodos(prev.filter(t => t.id !== id));
    try {
      await todoAPI.deleteTodo(String(id));
    } catch (e) {
      console.error('Ошибка удаления задачи:', e);
      setTodos(prev); // rollback
    }
  };

  const editTodo = async (id: number, newText: string) => {
    try {
      const updated = await todoAPI.updateTodo(String(id), { text: newText });
      setTodos(prev => prev.map(t => t.id === id ? updated : t));
    } catch (e) {
      console.error('Ошибка обновления задачи:', e);
    }
  };

  const updateTodoPriority = async (id: number, priority: 'low' | 'medium' | 'high') => {
    try {
      const updated = await todoAPI.updatePriority(String(id), priority);
      setTodos(prev => prev.map(t => t.id === id ? updated : t));
    } catch (e) {
      console.error('Ошибка обновления приоритета:', e);
    }
  };

  const clearCompleted = async () => {
    const prev = todos;
    const remaining = prev.filter(t => !t.completed);
    setTodos(remaining);
    try {
      await todoAPI.clearCompleted();
    } catch (e) {
      console.error('Ошибка очистки завершённых задач:', e);
      setTodos(prev); // rollback
    }
  };

  const handleImportTodos = (imported: Todo[]) => {
    setTodos(prev => {
      const existingIds = new Set(prev.map(t => t.id));
      const fresh = imported.filter(t => !existingIds.has(t.id));
      return [...prev, ...fresh];
    });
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
          {loading && <div style={{ marginTop: 8 }}>Загрузка...</div>}
          {error && <div style={{ color: 'red' }}>{error}</div>}
          <Stats todos={todos} onClearCompleted={clearCompleted} onImportTodos={handleImportTodos} />
          <FilterButtons
            currentFilter={filter}
            onFilterChange={setFilter}
          />
          <TodoList
            todos={filteredTodos}
            onToggle={(id: number) => toggleTodo(id)}
            onDelete={(id: number) => deleteTodo(id)}
            onEdit={(id: number, newText: string) => editTodo(id, newText)}
            onUpdatePriority={(id: number, p) => updateTodoPriority(id, p)}
          />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
