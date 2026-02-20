import { createSlice } from '@reduxjs/toolkit';

const pointsSlice = createSlice({
    name: 'points',
    initialState: {
        points: []
    },
    reducers: {
        setPoints: (state, action) => {
            state.points = action.payload;
        },
        addPoint: (state, action) => {
            state.points.unshift(action.payload);
        },
        clearPoints: (state) => {
            state.points = [];
        }
    }
});

export const { setPoints, addPoint, clearPoints } = pointsSlice.actions;
export default pointsSlice.reducer;