import { useState } from "react";
import { useNavigate } from "react-router";

// View Page ni jm But in Card view all data show
type FoodItem = {
  id: number;
  food_name: string;
  food_category: string;
  food_cuisine: string;
  food_price: string | number;
  food_description: string;
  food_image: string;
  food_diet: string;
  food_tags: string[];
};

export default function Homepage() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const [foodData] = useState<FoodItem[]>(() => {
    const savedFoodItems = localStorage.getItem("foodItems");
    if (savedFoodItems) {
      try {
        return JSON.parse(savedFoodItems);
      } catch {
        return [];
      }
    }
    return [];
  });

  const filteredFoodData = foodData.filter((food) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      food.food_name?.toLowerCase().includes(searchLower) ||
      food.food_category?.toLowerCase().includes(searchLower) ||
      food.food_cuisine?.toLowerCase().includes(searchLower) ||
      food.food_tags?.some((tag) => tag.toLowerCase().includes(searchLower))
    );
  });

  const getDietBadgeStyle = (diet: string) => {
    switch (diet?.toLowerCase()) {
      case "vegetarian":
        return "bg-green-100 text-green-800 border-green-300";
      case "vegan":
        return "bg-emerald-100 text-emerald-800 border-emerald-300";
      case "non-vegetarian":
        return "bg-red-100 text-red-800 border-red-300";
      case "gluten-free":
        return "bg-amber-100 text-amber-800 border-amber-300";
      case "eggetarian":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "dairy-free":
        return "bg-sky-100 text-sky-800 border-sky-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-10 flex flex-col items-start justify-between gap-6 border-b-2 border-orange-100 pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#2D1B0E]">
            Meal<span className="text-[#FF6B35]">Nest</span>
          </h1>
          <p className="mt-3 text-base text-gray-600">
            Discover and explore your delicious food collection.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          {/* Search Bar */}
          <div className="group relative w-full sm:w-80">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <svg
                className="h-4 w-4 text-gray-400 transition-colors group-focus-within:text-[#FF6B35]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <input
              type="text"
              placeholder="Search food, category, tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border-2 border-orange-100 bg-[#FFF8F0] py-3 pl-10 pr-10 text-sm text-[#2D1B0E] transition-all placeholder:text-gray-400 focus:border-[#FF6B35] focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/10"
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 transition-colors hover:text-[#FF6B35]"
                type="button"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>

          <button
            onClick={() => navigate("/add")}
            type="button"
            className="shrink-0 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-400/60 active:scale-95"
          >
            <span className="flex items-center gap-2">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Food
            </span>
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full border-2 border-orange-100 bg-[#FFF8F0] px-4 py-1.5 text-xs font-bold text-[#2D1B0E]">
          Showing {filteredFoodData.length} of {foodData.length} items
        </span>

        <button
          onClick={() => navigate("/view")}
          type="button"
          className="rounded-full border-2 border-orange-100 bg-white px-4 py-1.5 text-xs font-bold text-[#FF6B35] transition-all hover:-translate-y-0.5 hover:border-[#FF6B35] hover:bg-[#FFF8F0]"
        >
          Switch to Table View →
        </button>
      </div>

      {/* Food Cards Grid */}
      {filteredFoodData.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredFoodData.map((food) => (
            <div
              key={food.id}
              onClick={() => navigate(`/details/${food.id}`)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:border-[#FF6B35] hover:shadow-2xl hover:shadow-orange-200/60"
            >
              {/* Image Section */}
              <div className="relative h-56 w-full overflow-hidden bg-[#FFF8F0]">
                {food.food_image ? (
                  <img
                    src={food.food_image}
                    alt={food.food_name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-6xl">
                    🍽️
                  </div>
                )}

                {/* Gradient Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Price Tag */}
                <div className="absolute right-4 top-4 rounded-xl border border-white/50 bg-white/90 px-3 py-1.5 text-sm font-extrabold text-[#FF6B35] shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                  ₹{Number(food.food_price || 0).toFixed(2)}
                </div>

                {/* Diet Badge */}
                <div className="absolute left-4 top-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md ${getDietBadgeStyle(
                      food.food_diet
                    )}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                    {food.food_diet}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex flex-1 flex-col p-6">
                {/* Category & Cuisine */}
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-lg bg-[#FFF8F0] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FF6B35]">
                    {food.food_category}
                  </span>
                  <span className="text-xs font-semibold text-gray-400">
                    • {food.food_cuisine}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-xl font-extrabold text-[#2D1B0E] transition-colors group-hover:text-[#FF6B35]">
                  {food.food_name}
                </h3>

                {/* Description */}
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500">
                  {food.food_description}
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {(food.food_tags || []).slice(0, 3).map((tag, index) => (
                    <span
                      key={`${food.id}-${tag}-${index}`}
                      className="inline-flex items-center rounded-md border border-orange-50 bg-[#FFF8F0]/50 px-2 py-0.5 text-[11px] font-semibold text-gray-600 transition-colors group-hover:border-orange-200 group-hover:text-[#2D1B0E]"
                    >
                      #{tag}
                    </span>
                  ))}
                  {food.food_tags?.length > 3 && (
                    <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-0.5 text-[11px] font-semibold text-gray-400">
                      +{food.food_tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-3xl border-2 border-orange-100 bg-white px-6 py-24 text-center shadow-sm">
          <div className="flex flex-col items-center justify-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF8F0] text-[#FF6B35]">
              <svg
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-[#2D1B0E]">
              {searchTerm ? "No foods found" : "No food items yet"}
            </h3>
            <p className="mt-1 max-w-sm text-sm text-gray-500">
              {searchTerm
                ? `We couldn't find anything matching "${searchTerm}". Try adjusting your search terms.`
                : "Your added food items will appear here. Start by adding your first food item."}
            </p>
            {searchTerm ? (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="mt-6 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition-all hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
              >
                Clear Search
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate("/add")}
                className="mt-6 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition-all hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
              >
                + Add Your First Food
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}