import { useState } from "react";
import AdminHeader from "./dashboard/AdminHeader";
import RecipeForm from "./blog/RecipeForm";
import RecipeGrid from "./blog/RecipeGrid";
import { useBlog } from "../../context/BlogContext";

const AdminDashboard = () => {
  const { recipes, loading, addRecipe, updateRecipe, deleteRecipe } = useBlog();
  const [showForm, setShowForm] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);

  const handleEdit = (recipe) => {
    setEditingRecipe(recipe);
    setShowForm(true);
  };

  const handleDelete = async (blogId) => {
    if (window.confirm("Are you sure you want to delete this recipe?")) {
      const result = await deleteRecipe(blogId);
      if (result.success) {
        alert("Recipe deleted successfully!");
      } else {
        alert("Failed to delete recipe: " + result.error);
      }
    }
  };

  const handleSubmit = async (formData) => {
    try {
      let result;
      
      if (editingRecipe) {
        // Update existing recipe - FIXED: Use blogId
        result = await updateRecipe(editingRecipe.blogId, formData);
      } else {
        // Create new recipe
        result = await addRecipe(formData);
      }

      if (result.success) {
        alert(editingRecipe ? "Recipe updated successfully!" : "Recipe created successfully!");
        setShowForm(false);
        setEditingRecipe(null);
      } else {
        alert("Failed to save recipe: " + result.error);
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("An error occurred while saving the recipe");
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingRecipe(null);
  };

  const handleAddNew = () => {
    setEditingRecipe(null);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-gray-600">Loading recipes...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <AdminHeader handleAddNew={handleAddNew} showForm={showForm} />

        {showForm ? (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {editingRecipe ? "Edit Recipe" : "Create New Recipe"}
            </h2>
            <RecipeForm
              recipe={editingRecipe}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          </div>
        ) : (
          <>
            {recipes.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No recipes yet. Create your first one!</p>
              </div>
            ) : (
              <RecipeGrid
                recipes={recipes}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;