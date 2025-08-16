import { createContext,useState,useContext,useEffect } from "react";

const MovieContext=createContext()

export const useMovieContext=()=> useContext(MovieContext)

export const MovieProvider=({children})=>{
    const [favorites,setFavourites]=useState([])

    useEffect(()=>{
        const storedFavs=localStorage.getItem("favourites")

        if(storedFavs) setFavourites(JSON.parse(storedFavs))
    },[])

    useEffect(()=>{
        localStorage.setItem('favorites',JSON.stringify(favorites))
    },[favorites])

    const addToFavorites=(movie)=>{
        setFavourites(prev=>[...prev,movie])
    }
    const removeFromFavorites=(movieId)=>{
        setFavourites(prev=>prev.filter(movie=>movie.id !== movieId))
    }
    const isFavorites=(movieId)=>{
        return favorites.some(movie=>movie.id===movieId)
    }
    const value={
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorites
    }
    return<MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}