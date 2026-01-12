import { useState } from "react";
import { ChevronDown, ChevronUp, Clock, Users } from "lucide-react";

const RecipeCard = ({ recipe, styles }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={styles.card.container}>
      <RecipeCuisine cuisine={recipe.cuisine} styles={styles} />
      <RecipeHeader name={recipe.blogName} description={recipe.description} styles={styles} />
      <AccordionToggle isExpanded={isExpanded} setIsExpanded={setIsExpanded} styles={styles} />
      {isExpanded && <RecipeDetails recipe={recipe} styles={styles} />}
      <RecipeFooter servings={recipe.servings} totalTime={recipe.totaltime} styles={styles} />
    </div>
  );
};

const RecipeCuisine = ({ cuisine, styles }) => {
  return (
    <span className={styles.card.cuisineBadge}>
      {cuisine}
    </span>
  );
};

const RecipeHeader = ({ name, description, styles }) => {
  return (
    <>
      <h3 className={styles.card.title}>{name}</h3>
      <p className={styles.card.description}>{description}</p>
    </>
  );
};

const AccordionToggle = ({ isExpanded, setIsExpanded, styles }) => {
  return (
    <button
      onClick={() => setIsExpanded(!isExpanded)}
      className={styles.card.accordionButton}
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

const RecipeDetails = ({ recipe, styles }) => {
  return (
    <div className={styles.card.accordionContent}>
      <Ingredients ingredients={recipe.ingredients} styles={styles} />
      <Steps steps={recipe.steps} styles={styles} />
    </div>
  );
};

const Ingredients = ({ ingredients, styles }) => {
  return (
    <div>
      <h4 className={styles.card.accordionHeading}>Ingredients:</h4>
      <ul className={styles.card.ingredientsList}>
        {ingredients.map((ingredient) => (
          <li 
            key={`ingredient-${ingredient.id}-${ingredient.name}`} 
            className={styles.card.ingredientItem}
          >
            <span>{ingredient.name}</span>
            <span className={styles.card.ingredientQty}>
              {ingredient.quantity}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Steps = ({ steps, styles }) => {
  return (
    <div>
      <h4 className={styles.card.accordionHeading}>Instructions:</h4>
      <ol className={styles.card.stepsList}>
        {steps.map((step, index) => (
          <li key={`step-${index}-${step.substring(0, 20)}`}>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
};

const RecipeFooter = ({ servings, totalTime, styles }) => {
  return (
    <div className={styles.card.footer}>
      <div className={styles.card.footerItem}>
        <Users className="w-4 h-4 text-orange-600" />
        <span>{servings} Servings</span>
      </div>
      <div className={styles.card.footerItem}>
        <Clock className="w-4 h-4 text-orange-600" />
        <span>{totalTime}</span>
      </div>
    </div>
  );
};

export default RecipeCard;