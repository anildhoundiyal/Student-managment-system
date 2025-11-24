import { configureStore } from '@reduxjs/toolkit'
import favoritesReducer from './favoritesSlice'


const Store = configureStore({
reducer: {
favorites: favoritesReducer,
},
})


export default Store    