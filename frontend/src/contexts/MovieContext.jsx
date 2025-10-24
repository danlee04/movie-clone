import { createContext, useContext, useEffect, useState, useMemo } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);

    // Load favorites from localStorage on mount
    useEffect(() => {
        try {
            const storedFavs = localStorage.getItem("favorites");
            if (storedFavs) setFavorites(JSON.parse(storedFavs));
        } catch (err) {
            console.error("Error reading favorites from localStorage", err);
        }
    }, []);

    // Save favorites to localStorage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem("favorites", JSON.stringify(favorites));
        } catch (err) {
            console.error("Error saving favorites to localStorage", err);
        }
    }, [favorites]);

    // Add a movie to favorites, avoiding duplicates
    const addToFavorites = (movie) => {
        if (!isFavorite(movie.id)) {
            setFavorites((prev) => [...prev, movie]);
        }
    };

    // Remove a movie from favorites by ID
    const removeFromFavorites = (movieId) => {
        setFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
    };

    // Check if a movie is in favorites
    const isFavorite = (movieId) => {
        return favorites.some((movie) => movie.id === movieId);
    };

    // Memoize the context value
    const value = useMemo(() => ({
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
    }), [favorites]);

    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    );
};
