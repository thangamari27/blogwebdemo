
//  Navbar styles
export const navbarStyles = {
  container: "bg-orange-400 text-gray-50 px-4 py-4 relative",
  wrapper: "flex justify-between items-center",

  brand: {
    wrapper: "flex gap-2 items-center",
    icon: "w-5 h-5",
    title: "font-bold text-lg",
  },

  navList: {
    container: "hidden md:flex gap-6 font-medium",
    wrapper: "flex items-center gap-2 hover:text-orange-900",
    icon: "w-4 h-4",
    text: "",
  },

  authButton: {
    container: "hidden md:flex gap-4",
    user: {
      btn: "flex gap-2 border-2 border-white rounded px-4 py-2 ",
      icon: "w-4 h-4",
      text: "",
    },
    admin: {
      btn: "flex gap-2 bg-white text-orange-500 rounded px-4 py-2",
      icon: "w-4 h-4",
      text: "",
    },
  },

  mobileView: "w-6 h-6 cursor-pointer",

  mobileMenu: {
    container:
      "md:hidden absolute top-full left-0 w-full bg-orange-50 text-orange-800 p-6 flex flex-col gap-4 z-50",
    link: "flex gap-2 items-center font-medium",
    auth: "flex flex-col gap-3 mt-4",
  },
};

// Home section
export const heroStyles = {
  section: "min-h-140 flex items-center bg-amber-100 m-4 rounded-xl",
  container: "py-10 md:py-20 px-10 md:px-30 space-y-6 text-center",
  badge: "inline-block bg-white/50 backdrop-blur-xl border-1 border-orange-200 py-3 px-6 rounded-lg shadow-lg",
  badgeText: "text-orange-600 font-medium drop-shadow-md",
  title: "mt-2 text-2xl md:text-5xl font-bold text-gray-800",
  description: "text-gray-700 font-medium",
  button: "text-gray-50 font-medium rounded px-10 py-3 bg-orange-400"
};

//  Blog section
export const blogStyles = {
  section: "bg-amber-50",
  container: "px-4 py-10 sm:px-6 md:px-10 lg:px-16 xl:px-20",
  header: {
    container: "text-center max-w-3xl mx-auto",
    badge: "inline-block bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-medium",
    title: 'mt-5 text-2xl sm:text-3xl md:text-5xl font-bold text-gray-800',
    description: "mt-3 text-gray-600 text-sm sm:text-base",
  },
  masonry: {
    wrapper: "flex -ml-6 w-auto mt-10",
    column: "pl-6 bg-clip-padding",
  },

  card: {
    container:
      "w-full mb-6 bg-white border border-gray-200 shadow-md hover:shadow-xl transition rounded-2xl p-4",

    cuisineBadge:
      "inline-block mb-3 border-2 border-orange-500 px-3 py-1 rounded-full text-xs font-bold text-orange-600 uppercase",

    title: "font-bold text-lg text-gray-800 mb-1",

    description: "text-gray-600 text-sm mb-4 line-clamp-2",

    accordionButton:
      "flex items-center justify-between w-full px-3 py-2 bg-orange-50 rounded-lg text-orange-700 font-semibold text-sm transition",

    accordionContent:
      "mt-3 p-3 max-h-56 overflow-y-auto border border-orange-300 rounded-lg space-y-4",

    accordionHeading:
      "text-sm font-bold text-gray-800 mb-2 underline decoration-orange-300",

    ingredientsList: "text-sm text-gray-700 space-y-1",

    ingredientItem: "flex justify-between",

    ingredientQty: "text-gray-500 font-medium",

    stepsList: "list-decimal pl-4 text-sm space-y-2",

    footer: "flex gap-3 mt-4",

    footerItem:
      "flex-1 flex items-center gap-2 bg-orange-100 border-l-4 border-orange-500 rounded-lg p-2 text-xs font-bold",
  },
};

// Footer styles
export const footerstyles = {
  container: "bg-orange-200 px-2 py-6",
  content: "flex items-center justify-center text-md md:text-lg font-medium text-gray-900",
  brand: "flex text-orange-500",
  icon: "w-6 h-6 mr-1",
};