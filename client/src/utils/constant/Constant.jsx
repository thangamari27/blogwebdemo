import { Home, ShieldUser, SwatchBook, User } from "lucide-react";

export const navbarContent = {
  brand: {
    title: "RecipePoint",
    path: "/",
    logo: SwatchBook,
  },
  navlist: [
    {
      id: 1,
      name: 'Home',
      path: '/',
      icon: Home,
    },
  ],
  authButton: [
    {
      id: 1,
      text: "User",
      icon: User,
      isBtn: "user",
      path: "/user",
    },
    {
      id: 2,
      text: "Admin",
      icon: ShieldUser,
      isBtn: "admin",
      path: "/admin",
    },
  ],
};

export const heroContent = {
  badge: "Welcome to our Food Recipe Blogs",
  title: "Beautiful blog will inspire you to try new recipes and create flavors",
  description: `The site was intended as a place to share recipes and stories, as "blogs" as we know them today didn't exist yet. As such, this blog is considered one of the very first of its kind! David has an immense number of recipes to choose from, but we highly recommend checking out his French cooking section`,
  button: {
    text: "View Blog",
    path: "/user"
  }
};

export const blogContent = {
  badge: "Blog Post",
  title: "The Spice Route of Tamil Nadu!!!",
  description: "Simple, delicious, and chef-tested recipes for the modern home cook. Explore curated Indian classics designed for your everyday kitchen.",
};

export const footerContent = {
  brand: "Recipe Point",
  icon: SwatchBook,
  copyRight: "copyrights reserved",
};