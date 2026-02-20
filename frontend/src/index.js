import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { Provider } from 'react-redux';
import { store } from './store/store'; // Эту ошибку исправим через минуту

// Стили PrimeReact
import "primereact/resources/themes/lara-light-indigo/theme.css";  // Тема
import "primereact/resources/primereact.min.css";                  // Core CSS
import "primeicons/primeicons.css";                                // Иконки
import "primeflex/primeflex.css";                                  // Grid система (для верстки)

import './index.css'; // Наши глобальные стили

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <Provider store={store}>
        <App />
    </Provider>
);