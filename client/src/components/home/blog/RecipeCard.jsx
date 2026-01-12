import { useState } from "react";
import { ChevronDown, ChevronUp, Clock, Users } from "lucide-react";
import { blogStyles } from "../../../utils/styles/Styles";

const RecipeCard = ({ recipe }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={blogStyles.card.container}>
      <RecipeCuisine cuisine={recipe.cuisine} />
      <RecipeHeader name={recipe.name} description={recipe.description} />
      <AccordionToggle isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
      {isExpanded && <RecipeDetails recipe={recipe} />}
      <RecipeFooter servings={recipe.servings} totalTime={recipe.total_time} />
    </div>
  );
};

const RecipeCuisine = ({ cuisine }) => {
  return (
    <span className={blogStyles.card.cuisineBadge}>
      {cuisine}
    </span>
  );
};

const RecipeHeader = ({ name, description }) => {
  return (
    <>
      <h3 className={blogStyles.card.title}>{name}</h3>
      <p className={blogStyles.card.description}>{description}</p>
    </>
  );
};

const AccordionToggle = ({ isExpanded, setIsExpanded }) => {
  return (
    <button
      onClick={() => setIsExpanded(!isExpanded)}
      className={blogStyles.card.accordionButton}
    >
      <span>View Recipe Details</span>
      {isExpanded ? (
        <ChevronUp className="w-4 h-4" />
      ) : (
        <ChevronDown className="w-4 h-4" />
      )}
    </button>
  );
};

const RecipeDetails = ({ recipe }) => {
  return (
    <div className={blogStyles.card.accordionContent}>
      <Ingredients ingredients={recipe.ingredients} />
      <Steps steps={recipe.steps} />
    </div>
  );
};

const Ingredients = ({ ingredients }) => {
  return (
    <div>
      <h4 className={blogStyles.card.accordionHeading}>Ingredients:</h4>
      <ul className={blogStyles.card.ingredientsList}>
        {ingredients.map((ingredient) => (
          <li key={ingredient.id} className={blogStyles.card.ingredientItem}>
            <span>{ingredient.name}</span>
            <span className={blogStyles.card.ingredientQty}>
              {ingredient.quantity}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Steps = ({ steps }) => {
  return (
    <div>
      <h4 className={blogStyles.card.accordionHeading}>Instructions:</h4>
      <ol className={blogStyles.card.stepsList}>
        {steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </div>
  );
};

const RecipeFooter = ({ servings, totalTime }) => {
  return (
    <div className={blogStyles.card.footer}>
      <div className={blogStyles.card.footerItem}>
        <Users className="w-4 h-4 text-orange-600" />
        <span>{servings} Servings</span>
      </div>
      <div className={blogStyles.card.footerItem}>
        <Clock className="w-4 h-4 text-orange-600" />
        <span>{totalTime}</span>
      </div>
    </div>
  );
};

export default RecipeCard;