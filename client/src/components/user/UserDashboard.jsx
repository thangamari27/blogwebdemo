import { blogStyles } from "../../utils/styles/Styles";
import { useBlog } from "../../context/BlogContext";
import MasonryGrid from './blog/MasonryGrid'

const UserDashboard = () => {
  const { recipes } = useBlog();
  const styles = blogStyles;

  return (
    <main className="bg-amber-50 min-h-screen">
      <div className="px-4 py-10 sm:px-6 md:px-10 lg:px-16 xl:px-20">
        <UserHeader />
        <MasonryGrid recipes={recipes} styles={styles} />
      </div>
    </main>
  );
};

const UserHeader = () => {
  return (
    <div className="text-center max-w-3xl mx-auto mb-10">
      <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-3">
        Browse All Recipes
      </h1>
      <p className="text-gray-600">
        Explore our collection of delicious recipes from various cuisines
      </p>
    </div>
  );
};

export default UserDashboard;