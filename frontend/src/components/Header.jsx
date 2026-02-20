import React from 'react';
import { Button } from 'primereact/button';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';

const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const username = useSelector(state => state.auth.username);

    const onLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header className="flex justify-content-between align-items-center p-3"
                style={{ backgroundColor: '#4a6fa5', color: 'white' }}>
            <div className="text-xl font-bold">
                Лабораторная №4 | Вар: 84375 | {username}
            </div>
            <Button label="Выйти" icon="pi pi-power-off"
                    className="p-button-danger p-button-sm"
                    onClick={onLogout} />
        </header>
    );
};

export default Header;