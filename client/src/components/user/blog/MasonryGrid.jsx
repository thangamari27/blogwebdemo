import { useState, useEffect } from "react";
import RecipeCard from "./RecipeCard";

const MasonryGrid = ({ recipes, styles }) => {
  const [columnCount, setColumnCount] = useState(3);

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth < 640) {
        setColumnCount(1);
      } else if (window.innerWidth < 1024) {
        setColumnCount(2);
      } else {
        setColumnCount(3);
      }
    };

    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  const columns = Array.from({ length: columnCount }, () => []);
  
  recipes.forEach((recipe, index) => {
    columns[index % columnCount].push(recipe);
  });

  return (
    <div className={styles.masonry.wrapper}>
      {columns.map((column, columnIndex) => (
        <div
          key={`column-${columnIndex}`}
          className={styles.masonry.column}
          style={{ width: `${100 / columnCount}%` }}
        >
          {column.map((recipe) => (
            <RecipeCard 
              key={recipe.blogId || recipe._id || `recipe-${recipe.blogName}`} 
              recipe={recipe} 
              styles={styles} 
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default MasonryGrid;