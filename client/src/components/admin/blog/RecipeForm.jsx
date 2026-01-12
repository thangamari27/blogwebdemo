import { useState, useEffect } from "react";
import { X, Plus } from "lucide-react";

const mapRecipeToForm = (recipe) => ({
  blogName: recipe.blogName || "",
  description: recipe.description || "",
  cuisine: recipe.cuisine || "",
  servings: recipe.servings?.toString() || "",
  totaltime: recipe.totaltime || "",
  ingredients: recipe.ingredients?.length
    ? recipe.ingredients.map((ing) => ({
        id: ing.id,
        name: ing.name,
        quantity: ing.quantity,
      }))
    : [{ id: 1, name: "", quantity: "" }],
  steps: recipe.steps?.length ? recipe.steps : [""],
});

const RecipeForm = ({ recipe, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    blogName: "",
    description: "",
    cuisine: "",
    servings: "",
    totaltime: "",
    ingredients: [{ id: 1, name: "", quantity: "" }],
    steps: [""]
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (recipe) {
      setFormData(mapRecipeToForm(recipe));
    } else {
      // Reset form for new recipe
      setFormData({
        blogName: "",
        description: "",
        cuisine: "",
        servings: "",
        totaltime: "",
        ingredients: [{ id: 1, name: "", quantity: "" }],
        steps: [""]
      });
    }
  }, [recipe]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleIngredientChange = (ingredientId, field, value) => {
    setFormData((prev) => ({
      ...prev,
      ingredients: prev.ingredients.map((ing) =>
        ing.id === ingredientId ? { ...ing, [field]: value } : ing
      ),
    }));
  };

  const addIngredient = () => {
    const newId = Math.max(...formData.ingredients.map((i) => i.id), 0) + 1;
    setFormData((prev) => ({
      ...prev,
      ingredients: [...prev.ingredients, { id: newId, name: "", quantity: "" }],
    }));
  };

  const removeIngredient = (id) => {
    if (formData.ingredients.length > 1) {
      setFormData((prev) => ({
        ...prev,
        ingredients: prev.ingredients.filter((ing) => ing.id !== id),
      }));
    }
  };

  const handleStepChange = (index, value) => {
    const newSteps = [...formData.steps];
    newSteps[index] = value;
    setFormData((prev) => ({ ...prev, steps: newSteps }));
  };

  const addStep = () => {
    setFormData((prev) => ({ ...prev, steps: [...prev.steps, ""] }));
  };

  const removeStep = (index) => {
    if (formData.steps.length > 1) {
      setFormData((prev) => ({
        ...prev,
        steps: prev.steps.filter((_, i) => i !== index),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isSubmitting) return; // Prevent double submission
    
    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        servings: Number(formData.servings), // Convert to number
      };

      await onSubmit(payload);
      
      // Form will be closed by parent component after successful submission
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-lg">
      <BasicInfo formData={formData} handleChange={handleChange} />
      <IngredientsSection
        ingredients={formData.ingredients}
        handleChange={handleIngredientChange}
        addIngredient={addIngredient}
        removeIngredient={removeIngredient}
      />
      <StepsSection
        steps={formData.steps}
        handleChange={handleStepChange}
        addStep={addStep}
        removeStep={removeStep}
      />
      <FormActions onCancel={onCancel} isSubmitting={isSubmitting} />
    </form>
  );
};

const BasicInfo = ({ formData, handleChange }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Recipe Name *
        </label>
        <input
          type="text"
          name="blogName"
          value={formData.blogName}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description *
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="3"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Cuisine *
        </label>
        <input
          type="text"
          name="cuisine"
          value={formData.cuisine}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Servings *
        </label>
        <input
          type="number"
          name="servings"
          value={formData.servings}
          onChange={handleChange}
          required
          min="1"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Total Time *
        </label>
        <input
          type="text"
          name="totaltime"
          value={formData.totaltime}
          onChange={handleChange}
          required
          placeholder="e.g., 40 minutes"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
    </div>
  );
};

const IngredientsSection = ({ ingredients, handleChange, addIngredient, removeIngredient }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <label className="block text-sm font-medium text-gray-700">
          Ingredients *
        </label>
        <button
          type="button"
          onClick={addIngredient}
          className="flex items-center gap-1 text-sm text-orange-600 hover:text-orange-700"
        >
          <Plus className="w-4 h-4" />
          Add Ingredient
        </button>
      </div>
      <div className="space-y-2">
        {ingredients.map((ingredient) => (
          <div key={ingredient.id} className="flex gap-2">
            <input
              type="text"
              value={ingredient.name}
              onChange={(e) => handleChange(ingredient.id, "name", e.target.value)}
              placeholder="Ingredient name"
              required
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
              type="text"
              value={ingredient.quantity}
              onChange={(e) => handleChange(ingredient.id, "quantity", e.target.value)}
              placeholder="Quantity"
              required
              className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {ingredients.length > 1 && (
              <button
                type="button"
                onClick={() => removeIngredient(ingredient.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const StepsSection = ({ steps, handleChange, addStep, removeStep }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <label className="block text-sm font-medium text-gray-700">
          Cooking Steps *
        </label>
        <button
          type="button"
          onClick={addStep}
          className="flex items-center gap-1 text-sm text-orange-600 hover:text-orange-700"
        >
          <Plus className="w-4 h-4" />
          Add Step
        </button>
      </div>
      <div className="space-y-2">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-2">
            <span className="flex-shrink-0 w-8 h-10 flex items-center justify-center bg-orange-100 text-orange-600 font-bold rounded-lg">
              {index + 1}
            </span>
            <textarea
              value={step}
              onChange={(e) => handleChange(index, e.target.value)}
              placeholder={`Step ${index + 1}`}
              required
              rows="2"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            {steps.length > 1 && (
              <button
                type="button"
                onClick={() => removeStep(index)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const FormActions = ({ onCancel, isSubmitting }) => {
  return (
    <div className="flex gap-3 justify-end pt-4 border-t">
      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Saving..." : "Save Recipe"}
      </button>
    </div>
  );
};

export default RecipeForm;