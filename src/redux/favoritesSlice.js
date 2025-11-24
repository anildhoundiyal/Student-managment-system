import { createSlice } from '@reduxjs/toolkit'


const initialState = {
favorites: [],
}


const favoritesSlice = createSlice({
name: 'favorites',
initialState,
reducers: {
addFavorite(state, action) {
const student = action.payload
const exists = state.favorites.find((s) => s.id === student.id)
if (!exists) state.favorites.push(student)
},
removeFavorite(state, action) {
const id = action.payload
state.favorites = state.favorites.filter((s) => s.id !== id)
},
clearFavorites(state) {
state.favorites = []
},
},
})


export const { addFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer