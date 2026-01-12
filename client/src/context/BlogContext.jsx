import { createContext, useContext, useState, useEffect } from "react";
import {
  fetchBlogs,
  createBlog,
  updateBlog,
  deleteBlog
} from "../services/blogApi";

const BlogContext = createContext();

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error("useBlog must be used within BlogProvider");
  }
  return context;
};

export const BlogProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load blogs on mount
  useEffect(() => {
    const loadBlogs = async () => {
      setLoading(true);
      try {
        const response = await fetchBlogs();
        setRecipes(response.data ?? response);
      } catch (err) {
        setError(err.message);
        console.error("Failed to load blogs:", err.message);
      } finally {
        setLoading(false);
      }
    };

    loadBlogs();
  }, []);

  // Add blog
  const addRecipe = async (recipe) => {
    try {
      const response = await createBlog(recipe);
      const newBlog = response.data ?? response;
      setRecipes(prev => [...prev, newBlog]);
      return { success: true, data: newBlog };
    } catch (err) {
      console.error("Add recipe failed:", err.message);
      return { success: false, error: err.message };
    }
  };

  // Update blog - FIXED: Use blogId consistently
  const updateRecipe = async (blogId, updatedRecipe) => {
    try {
      const response = await updateBlog(blogId, updatedRecipe);
      const updatedBlog = response.data ?? response;

      setRecipes(prev =>
        prev.map(recipe =>
          recipe.blogId === blogId ? updatedBlog : recipe
        )
      );
      return { success: true, data: updatedBlog };
    } catch (err) {
      console.error("Update recipe failed:", err.message);
      return { success: false, error: err.message };
    }
  };

  // Delete blog - FIXED: Use blogId consistently
  const deleteRecipe = async (blogId) => {
    try {
      await deleteBlog(blogId);
      setRecipes(prev => prev.filter(recipe => recipe.blogId !== blogId));
      return { success: true };
    } catch (err) {
      console.error("Delete recipe failed:", err.message);
      return { success: false, error: err.message };
    }
  };

  const value = {
    recipes,
    loading,
    error,
    addRecipe,
    updateRecipe,
    deleteRecipe
  };

  return (
    <BlogContext.Provider value={value}>
      {children}
    </BlogContext.Provider>
  );
};