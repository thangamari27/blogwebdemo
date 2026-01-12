import { Edit, Trash2, Clock, Users } from "lucide-react";

const AdminRecipeCard = ({ recipe, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-gray-200 shadow-md hover:shadow-xl transition rounded-2xl p-4">
      <div className="flex justify-between items-start mb-3">
        <span className="inline-block border-2 border-orange-500 px-3 py-1 rounded-full text-xs font-bold text-orange-600 uppercase">
          {recipe.cuisine}
        </span>
        <ActionButtons recipe={recipe} onEdit={onEdit} onDelete={onDelete} />
      </div>
      
      <h3 className="font-bold text-lg text-gray-800 mb-1">{recipe.blogName}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{recipe.description}</p>
      
      <RecipeMetrics recipe={recipe} />
    </div>
  );
};

const ActionButtons = ({ recipe, onEdit, onDelete }) => {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onEdit(recipe)}
        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
        title="Edit Recipe"
      >
        <Edit className="w-4 h-4" />
      </button>
      <button
        onClick={() => onDelete(recipe.blogId)}
        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
        title="Delete Recipe"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};

const RecipeMetrics = ({ recipe }) => {
  return (
    <div className="flex gap-3 mt-4">
      <div className="flex-1 flex items-center gap-2 bg-orange-100 border-l-4 border-orange-500 rounded-lg p-2 text-xs font-bold">
        <Users className="w-4 h-4 text-orange-600" />
        <span>{recipe.servings} Servings</span>
      </div>
      <div className="flex-1 flex items-center gap-2 bg-orange-100 border-l-4 border-orange-500 rounded-lg p-2 text-xs font-bold">
        <Clock className="w-4 h-4 text-orange-600" />
        <span>{recipe.totaltime}</span>
      </div>
    </div>
  );
};

export default AdminRecipeCard;