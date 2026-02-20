import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import api from '../api/axios';
import { loginSuccess } from '../store/authSlice';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleAuth = async (endpoint) => {
        setError(null);
        try {
            const res = await api.post(`/auth/${endpoint}`, { username, password });
            const token = res.data.token;

            dispatch(loginSuccess({ token, username }));
            navigate('/main');
        } catch (err) {
            let msg = "Неизвестная ошибка";

            if (err.response) {
                if (err.response.data && err.response.data.error) {
                    msg = err.response.data.error;
                } else {
                    msg = `Ошибка сервера: ${err.response.status}`;
                }
            } else if (err.request) {
                msg = "Сервер недоступен (Проверьте WildFly)";
            } else {
                msg = "Ошибка настройки запроса";
            }

            setError(msg);
        }
    };

    return (
        <div className="flex align-items-center justify-content-center min-h-screen bg-blue-50">
            <Card title="Вход в систему" className="w-full md:w-25rem shadow-4">
                <div className="flex flex-column gap-3">
                    {error && <Message severity="error" text={error} className="w-full" />}

                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon"><i className="pi pi-user"></i></span>
                        <InputText
                            placeholder="Логин"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon"><i className="pi pi-lock"></i></span>
                        <Password
                            placeholder="Пароль"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            toggleMask
                            feedback={false}
                            className="w-full"
                            inputClassName="w-full"
                        />
                    </div>

                    <div className="flex justify-content-between gap-2 mt-2">
                        <Button label="Войти" onClick={() => handleAuth('login')} />
                        <Button label="Регистрация" className="p-button-secondary" onClick={() => handleAuth('register')} />
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default LoginPage;