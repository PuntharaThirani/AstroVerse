
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "../lib/supabase";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user, loading: authLoading } = useAuth();

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load logged-in user's favorites
  useEffect(() => {
    let isMounted = true;

    const loadFavorites = async () => {
      if (authLoading) return;

      if (!user) {
        setFavorites([]);
        setLoading(false);
        return;
      }

      setLoading(true);

      const { data, error } = await supabase
        .from("favorites")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!isMounted) return;

      if (error) {
        console.error("Failed to load favorites:", error.message);
        setFavorites([]);
      } else {
        const formattedFavorites = data.map((item) => ({
          id: item.item_id,
          title: item.title,
          category: item.category,
          description: item.description,
          image: item.image_url,
          source: item.source_url,
        }));

        setFavorites(formattedFavorites);
      }

      setLoading(false);
    };

    loadFavorites();

    return () => {
      isMounted = false;
    };
  }, [user, authLoading]);

  // Add favorite
  const addFavorite = async (item) => {
    if (!user) return { error: new Error("Please log in first.") };

    const favoriteData = {
      user_id: user.id,
      item_id: String(item.id),
      title: item.title,
      category: item.category || null,
      description: item.description || null,
      image_url: item.image || item.image_url || null,
      source_url: item.source || item.source_url || null,
    };

    const { data, error } = await supabase
      .from("favorites")
      .upsert(favoriteData, {
        onConflict: "user_id,item_id",
      })
      .select()
      .single();

    if (error) {
      console.error("Failed to add favorite:", error.message);
      return { error };
    }

    setFavorites((previous) => {
      const exists = previous.some(
        (favorite) => favorite.id === String(item.id)
      );

      if (exists) return previous;

      return [
        {
          ...item,
          id: String(item.id),
        },
        ...previous,
      ];
    });

    return { data, error: null };
  };

  // Remove favorite
  const removeFavorite = async (id) => {
    if (!user) return { error: new Error("Please log in first.") };

    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("item_id", String(id));

    if (error) {
      console.error("Failed to remove favorite:", error.message);
      return { error };
    }

    setFavorites((previous) =>
      previous.filter((item) => item.id !== String(id))
    );

    return { error: null };
  };

  // Check favorite
  const isFavorite = (id) => {
    return favorites.some(
      (item) => item.id === String(id)
    );
  };

  // Toggle favorite
  const toggleFavorite = async (item) => {
    if (isFavorite(item.id)) {
      return removeFavorite(item.id);
    }

    return addFavorite(item);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        loading,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavorites must be used inside FavoritesProvider"
    );
  }

  return context;
}
