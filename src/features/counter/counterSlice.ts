import { createSlice } from "@reduxjs/toolkit";

export interface counterProps {
    id: number
    value: number
}

const initialState: counterProps[] = [{
    id: 1,
    value: 0
},
{
    id: 2,
    value: 0
}
]

export const counterSlice = createSlice({
    name: "counters",
    initialState,
    reducers: {
        increment: (state, action) => {
            const countIndex = state.findIndex(c => c.id === action.payload)
            state[countIndex].value++
        },
        decrement: (state, action) => {
            const countIndex = state.findIndex(c => c.id === action.payload)
            state[countIndex].value--
        }
    }
})

export const { increment, decrement } = counterSlice.actions
export default counterSlice.reducer