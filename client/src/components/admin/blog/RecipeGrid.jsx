import AdminRecipeCard from "./AdminRecipeCard"

function RecipeGrid({ recipes, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe, index) => (
        <AdminRecipeCard
          key={recipe.blogId || recipe._id || `recipe-${index}`}
          recipe={recipe}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default RecipeGrid