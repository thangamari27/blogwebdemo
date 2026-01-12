import { Link } from "react-router";
import { Home, ChefHat } from "lucide-react";

const NotFound = () => {
  return (
    <main className="min-h-screen bg-amber-50 flex items-center justify-center px-4">
      <div className="text-center">
        <ChefHat className="w-20 h-20 text-orange-400 mx-auto mb-6" />
        
        <h1 className="text-6xl md:text-8xl font-bold text-orange-500 mb-4">
          404
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
          Recipe Not Found!
        </h2>
        
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist. 
          Let's get you back to our delicious recipes.
        </p>
        
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition shadow-md font-medium"
        >
          <Home className="w-5 h-5" />
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;