import React, { useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import api from '../api/axios';
import { addPoint } from '../store/pointsSlice';

const Graph = ({ rValue }) => {
    const canvasRef = useRef(null);
    const points = useSelector((state) => state.points.points);
    const dispatch = useDispatch();

    const SIZE = 300;
    const CENTER = SIZE / 2;
    const SCALE = 30;

    const draw = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        ctx.clearRect(0, 0, SIZE, SIZE);
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, SIZE, SIZE);

        if (rValue && rValue > 0) {
            ctx.fillStyle = 'rgba(63, 81, 181, 0.5)';
            const rPx = rValue * SCALE;
            const halfRPx = rPx / 2;

            ctx.fillRect(CENTER, CENTER - halfRPx, rPx, halfRPx);
            ctx.beginPath();
            ctx.moveTo(CENTER, CENTER);
            ctx.arc(CENTER, CENTER, halfRPx, 0, Math.PI / 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(CENTER, CENTER);
            ctx.lineTo(CENTER - halfRPx, CENTER);
            ctx.lineTo(CENTER, CENTER + halfRPx);
            ctx.fill();
        }

        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, CENTER); ctx.lineTo(SIZE, CENTER);
        ctx.moveTo(CENTER, 0); ctx.lineTo(CENTER, SIZE);
        ctx.stroke();

        ctx.font = '12px Arial';
        ctx.fillStyle = 'black';
        const marks = [-4, -2, 2, 4];

        marks.forEach(m => {
            const x = CENTER + m * SCALE;
            ctx.beginPath(); ctx.moveTo(x, CENTER - 5); ctx.lineTo(x, CENTER + 5); ctx.stroke();
            ctx.fillText(m.toString(), x - 5, CENTER - 10);
        });
        marks.forEach(m => {
            const y = CENTER - m * SCALE;
            ctx.beginPath(); ctx.moveTo(CENTER - 5, y); ctx.lineTo(CENTER + 5, y); ctx.stroke();
            ctx.fillText(m.toString(), CENTER + 8, y + 4);
        });
        ctx.fillText('X', SIZE - 10, CENTER - 5);
        ctx.fillText('Y', CENTER + 5, 10);

        points.forEach(p => {
            const xPx = CENTER + p.x * SCALE;
            const yPx = CENTER - p.y * SCALE;

            ctx.beginPath();
            ctx.fillStyle = p.hit ? '#4CAF50' : '#F44336';
            ctx.arc(xPx, yPx, 4, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#333';
            ctx.stroke();
        });
    };

    useEffect(() => {
        draw();
    }, [rValue, points]);

    const handleClick = (e) => {
        if (!rValue || rValue <= 0) {
            alert("Выберите корректный радиус R перед кликом!");
            return;
        }

        const rect = canvasRef.current.getBoundingClientRect();
        const xClick = e.clientX - rect.left;
        const yClick = e.clientY - rect.top;

        let xValRaw = (xClick - CENTER) / SCALE;
        let yVal = (CENTER - yClick) / SCALE;

        const xVal = Math.round(xValRaw);

        yVal = parseFloat(yVal.toFixed(2));
        api.post('/points', { x: xVal, y: yVal, r: rValue })
            .then(res => {
                dispatch(addPoint(res.data));
            })
            .catch(err => {
                if (err.response && err.response.data) {
                    alert(err.response.data);
                } else {
                    alert("Ошибка сети или сервер недоступен");
                }
            });
    };

    return (
        <div className="flex justify-content-center">
            <canvas
                ref={canvasRef}
                width={SIZE}
                height={SIZE}
                onClick={handleClick}
                style={{
                    cursor: rValue ? 'pointer' : 'not-allowed',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    backgroundColor: '#fff'
                }}
            />
        </div>
    );
};

export default Graph;