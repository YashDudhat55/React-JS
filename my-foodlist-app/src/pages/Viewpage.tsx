import { useState } from "react";
import { useNavigate } from "react-router";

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


// Show Table view
export default function ViewFood() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const [foodData, setFoodData] = useState<FoodItem[]>(() => {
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

  // Delete Food
  const DeleteFood = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food item?"
    );

    if (confirmDelete) {
      const updatedFoodData = foodData.filter((food) => food.id !== id);
      setFoodData(updatedFoodData);
      localStorage.setItem("foodItems", JSON.stringify(updatedFoodData));
    }
  };

  const ExportFoodData = () => {
    if (foodData.length === 0) {
      alert("There are no food items to export.");
      return;
    }

    const headings = [
      "Food Name",
      "Category",
      "Cuisine",
      "Price",
      "Description",
      "Image",
      "Diet",
      "Tags",
    ];

    const rows = foodData.map((food) => [
      food.food_name,
      food.food_category,
      food.food_cuisine,
      food.food_price,
      food.food_description,
      food.food_image,
      food.food_diet,
      (food.food_tags || []).join(", "),
    ]);

    const csvContent = [headings, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    // Added \uFEFF (BOM) so Excel correctly reads special characters like ₹
    const file = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mealnest-food-items.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-10 flex flex-col items-start justify-between gap-6 border-b-2 border-orange-100 pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#2D1B0E]">
            Food <span className="text-[#FF6B35]">Database</span>
          </h1>
          <p className="mt-3 text-base text-gray-600">
            View, manage, and organize all the food items you've added.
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
            onClick={ExportFoodData}
            type="button"
            className="shrink-0 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-400/60 active:scale-95"
          >
            <span className="flex items-center gap-2">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Export Data
            </span>
          </button>
        </div>
      </div>

      {/* Food Table */}
      <div className="overflow-hidden rounded-3xl border-2 border-orange-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left">
            <thead className="border-b-2 border-orange-100 bg-[#FFF8F0] text-xs uppercase tracking-wider text-[#2D1B0E]">
              <tr>
                <th className="px-6 py-4 font-bold">Food Item</th>
                <th className="px-6 py-4 font-bold">Category</th>
                <th className="px-6 py-4 font-bold">Cuisine</th>
                <th className="px-6 py-4 font-bold">Diet</th>
                <th className="px-6 py-4 font-bold">Tags</th>
                <th className="px-6 py-4 text-right font-bold">Price</th>
                <th className="px-6 py-4 text-center font-bold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-orange-50">
              {filteredFoodData.length > 0 ? (
                filteredFoodData.map((food) => (
                  <tr
                    key={food.id}
                    className="group transition-all duration-300 hover:bg-[#FFF8F0]"
                  >
                    {/* Food Name & Image */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 border-orange-100 bg-[#FFF8F0] shadow-sm transition-all duration-300 group-hover:border-[#FF6B35] group-hover:scale-105">
                          {food.food_image ? (
                            <img
                              src={food.food_image}
                              alt={food.food_name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-xl">
                              🍽️
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="text-base font-bold text-[#2D1B0E] transition-colors group-hover:text-[#FF6B35]">
                            {food.food_name}
                          </div>
                          <div className="mt-0.5 max-w-[220px] truncate text-xs text-gray-500">
                            {food.food_description}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="inline-flex items-center rounded-full border-2 border-orange-100 bg-[#FFF8F0] px-3 py-1 text-xs font-semibold text-[#2D1B0E] transition-all group-hover:border-[#FF6B35]">
                        {food.food_category}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-sm font-medium text-gray-600 group-hover:text-[#2D1B0E]">
                      {food.food_cuisine}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-bold transition-transform group-hover:scale-105 ${getDietBadgeStyle(
                          food.food_diet
                        )}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                        {food.food_diet}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex max-w-[180px] flex-wrap gap-1.5">
                        {(food.food_tags || []).map((tag, index) => (
                          <span
                            key={`${food.id}-${tag}-${index}`}
                            className="inline-flex items-center rounded-full border-2 border-orange-100 bg-[#FFF8F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#2D1B0E] transition-all hover:-translate-y-0.5 hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="px-6 py-5 text-right">
                      <span className="text-base font-extrabold text-[#2D1B0E] transition-colors group-hover:text-[#FF6B35]">
                        ₹{Number(food.food_price || 0).toFixed(2)}
                      </span>
                    </td>

                    {/* Edit Page */}
                    <td className="px-6 py-5 text-center">
                      <div className="flex items-center justify-center gap-2 opacity-70 transition-opacity group-hover:opacity-100">
                        <button
                          type="button"
                          title="Edit"
                          onClick={() => navigate(`/update/${food.id}`)}
                          className="rounded-xl border-2 border-orange-100 bg-white p-2 text-[#2D1B0E] transition-all hover:-translate-y-1 hover:border-[#FF6B35] hover:bg-[#FFF8F0] hover:text-[#FF6B35] active:scale-95"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-4 w-4"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
                            />
                          </svg>
                        </button>

                        <button
                          type="button"
                          title="Delete"
                          onClick={() => DeleteFood(food.id)}
                          className="rounded-xl border-2 border-orange-100 bg-white p-2 text-[#2D1B0E] transition-all hover:-translate-y-1 hover:border-red-300 hover:bg-red-50 hover:text-red-600 active:scale-95"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-4 w-4"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-24 text-center">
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
                      {searchTerm && (
                        <button
                          type="button"
                          onClick={() => setSearchTerm("")}
                          className="mt-6 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition-all hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
                        >
                          Clear Search
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex items-center justify-between border-t-2 border-orange-100 bg-[#FFF8F0] px-6 py-4">
          <span className="text-sm text-gray-600">
            Showing{" "}
            <span className="font-bold text-[#2D1B0E]">
              {filteredFoodData.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-[#2D1B0E]">{foodData.length}</span>{" "}
            food items
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-xl border-2 border-orange-100 bg-white px-4 py-2 text-sm font-bold text-gray-600 transition-all hover:bg-[#FFF8F0] hover:text-[#2D1B0E] disabled:cursor-not-allowed disabled:opacity-50"
              disabled
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded-xl border-2 border-orange-100 bg-white px-4 py-2 text-sm font-bold text-gray-600 transition-all hover:bg-[#FFF8F0] hover:text-[#2D1B0E] disabled:cursor-not-allowed disabled:opacity-50"
              disabled
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}