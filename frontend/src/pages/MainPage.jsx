import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Checkbox } from 'primereact/checkbox';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

import Header from '../components/Header';
import Graph from '../components/Graph';
import api from '../api/axios';
import { setPoints, addPoint, clearPoints } from '../store/pointsSlice';

const MainPage = () => {
    const dispatch = useDispatch();
    const points = useSelector(state => state.points.points);

    const [xValues, setXValues] = useState([]);
    const [yValue, setYValue] = useState('');
    const [rValue, setRValue] = useState(null);

    useEffect(() => {
        api.get('/points')
            .then(res => dispatch(setPoints(res.data.reverse())))
            .catch(console.error);
    }, [dispatch]);

    const onXChange = (e) => {
        let selected = [...xValues];
        if (e.checked) selected.push(e.value);
        else selected.splice(selected.indexOf(e.value), 1);
        setXValues(selected);
    };

    const onRChange = (e) => {
        if (e.checked) setRValue(e.value);
        else if (rValue === e.value) setRValue(null);
    };

    const handleSubmit = () => {
        if (xValues.length === 0) { alert("Выберите X!"); return; }
        if (!rValue) { alert("Выберите R!"); return; }

        let y = parseFloat(yValue.replace(',', '.'));
        if (isNaN(y) || y < -3 || y > 3) {
            alert("Y должен быть числом от -3 до 3!");
            return;
        }

        xValues.forEach(x => {
            api.post('/points', { x, y: parseFloat(yValue.replace(',', '.')), r: rValue })
                .then(res => dispatch(addPoint(res.data)))
                .catch(err => {
                    if (err.response && err.response.data) {
                        alert(err.response.data);
                    } else {
                        alert("Ошибка отправки: " + err.message);
                    }
                });
        });
    };

    const handleClear = () => {
        api.delete('/points')
            .then(() => dispatch(clearPoints()))
            .catch(console.error);
    };

    const xOptions = [-3, -2, -1, 0, 1, 2, 3, 4, 5];
    const rOptions = [-3, -2, -1, 0, 1, 2, 3, 4, 5];

    const formatDate = (dateString) => {
        if(!dateString) return "";
        return new Date(dateString).toLocaleString();
    }

    return (
        <div className="main-container">
            <Header />

            <div className="content-grid">
                <div className="card flex flex-column gap-4">
                    <Graph rValue={rValue} />

                    <div className="p-fluid">
                        <div className="field">
                            <label className="font-bold">X:</label>
                            <div className="flex flex-wrap gap-3">
                                {xOptions.map(val => (
                                    <div key={val} className="flex align-items-center">
                                        <Checkbox inputId={`x${val}`} value={val} onChange={onXChange} checked={xValues.includes(val)} />
                                        <label htmlFor={`x${val}`} className="ml-2">{val}</label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="field">
                            <label htmlFor="y" className="font-bold">Y (-3 ... 3):</label>
                            <InputText id="y" value={yValue} onChange={(e) => setYValue(e.target.value)} />
                        </div>

                        <div className="field">
                            <label className="font-bold">R:</label>
                            <div className="flex flex-wrap gap-3">
                                {rOptions.map(val => (
                                    <div key={val} className="flex align-items-center">
                                        <Checkbox inputId={`r${val}`} value={val} onChange={onRChange} checked={rValue === val} />
                                        <label htmlFor={`r${val}`} className="ml-2">{val}</label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <Button label="Проверить" icon="pi pi-check" onClick={handleSubmit} />
                            <Button label="Очистить" icon="pi pi-trash" className="p-button-danger p-button-outlined" onClick={handleClear} />
                        </div>
                    </div>
                </div>

                <div className="card">
                    <DataTable value={points} paginator rows={10} scrollable scrollHeight="500px" emptyMessage="Нет точек">
                        <Column field="x" header="X" />
                        <Column field="y" header="Y" />
                        <Column field="r" header="R" />
                        <Column field="hit" header="Результат" body={(row) =>
                            <span className={row.hit ? "text-green-500 font-bold" : "text-red-500 font-bold"}>
                                {row.hit ? "Попал" : "Мимо"}
                            </span>
                        } />
                        <Column field="currentTime" header="Время" body={(row) => formatDate(row.currentTime)} />
                        <Column field="executionTime" header="Вып (мкс)" />
                    </DataTable>
                </div>
            </div>
        </div>
    );
};

export default MainPage;