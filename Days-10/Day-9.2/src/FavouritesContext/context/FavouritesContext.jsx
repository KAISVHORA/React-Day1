import { createContext, useContext, useEffect, useState } from "react";


const favouritesContext = createContext(null);

// Step 2: Create Provider
export function FavouritesProvider({ children }) {

    // Step 3: Load saved favourites
    const [favourites, setFavourites] = useState(() => {
        try {
            const saved = localStorage.getItem("favourites");
            const data = saved ? JSON.parse(saved) : [];

            return Array.isArray(data) ? data.filter((item) => item && item.id != null) : [];
        } catch {
            return [];
        }
    });

    // Step 4: Save favourites
    useEffect(() => {
        try {
            localStorage.setItem(
                "favourites",
                JSON.stringify(favourites)
            );
        } catch (error) {
            console.error("Storage error:", error);
        }

        console.log("Updated Favourites:", favourites);
        console.log("Total Favourites:", favourites.length);

    }, [favourites]);

    // Step 5: Check favourite

    function isFavourite(id) {
        return favourites.some((item) => item.id === id);
    }

    // Step 6: Add or remove favourite

    function toggleFavourite(product) {
        setFavourites((prev) => {
            const exists = prev.some((item) => item.id === product.id);

            return exists
                ? prev.filter((item) => item.id !== product.id)
                : [...prev, product];
        });
    }


    // Step 7: Share data
    return (
        <favouritesContext.Provider
            value={{
                favourites,
                toggleFavourite,
                isFavourite
            }}
        >
            {children}
        </favouritesContext.Provider>
    )
}

// Step 8: Create custom hook
export function useFavourites() {

    const context = useContext(favouritesContext);

    if (!context) {
        throw new Error("useFavourites must be used inside FavouritesProvider");
    };

    return context;
}