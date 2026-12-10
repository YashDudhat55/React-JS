import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";

type foodItemsDataType = {
  id: number;
  food_name: string;
  food_category: string;
  food_cuisine: string;
  food_price: string;
  food_description: string;
  food_image: string;
  food_diet: string;
  food_tags: string[];
};

interface FoodErrors {
  food_name?: string;
  food_category?: string;
  food_cuisine?: string;
  food_price?: string;
  food_description?: string;
  food_image?: string;
  food_diet?: string;
  food_tags?: string;
}

// Auto Fill form
export default function Updatepage() {
  // Using 'id' to match your router path "update/:id"
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [previewError, setPreviewError] = useState(false);

  const foodCategories = [
    { value: "main-course", label: "Main Course" },
    { value: "appetizer", label: "Appetizer / Starter" },
    { value: "dessert", label: "Dessert" },
    { value: "beverage", label: "Beverage / Drink" },
    { value: "breakfast", label: "Breakfast" },
    { value: "salad", label: "Salad" },
    { value: "soup", label: "Soup" },
    { value: "side-dish", label: "Side Dish" },
    { value: "snack", label: "Snack" },
    { value: "bakery", label: "Bakery / Bread" },
  ];

  const cuisineTypes = [
    { value: "italian", label: "Italian" },
    { value: "mexican", label: "Mexican" },
    { value: "indian", label: "Indian" },
    { value: "chinese", label: "Chinese" },
    { value: "japanese", label: "Japanese" },
    { value: "american", label: "American" },
    { value: "french", label: "French" },
    { value: "mediterranean", label: "Mediterranean" },
    { value: "thai", label: "Thai" },
    { value: "greek", label: "Greek" },
  ];

  const dietOptions = [
    { value: "vegetarian", label: "Vegetarian" },
    { value: "non-vegetarian", label: "Non-Vegetarian" },
    { value: "vegan", label: "Vegan" },
    { value: "gluten-free", label: "Gluten-Free" },
    { value: "dairy-free", label: "Dairy-Free" },
    { value: "eggetarian", label: "Eggetarian" },
  ];

  const foodTags = [
    { value: "spicy", label: "Spicy" },
    { value: "sweet", label: "Sweet" },
    { value: "savory", label: "Savory" },
    { value: "best seller", label: "Best Seller" },
    { value: "bitter", label: "Bitter" },
    { value: "salty", label: "Salty" },
    { value: "crispy", label: "Crispy" },
    { value: "creamy", label: "Creamy" },
    { value: "crunchy", label: "Crunchy" },
    { value: "Cheese", label: "Cheese" },
    { value: "tender", label: "Tender" },
    { value: "juicy", label: "Juicy" },
    { value: "smoky", label: "Smoky" },
    { value: "chocolate", label: "Chocolate" },
    { value: "new", label: "New" },
    { value: "popular", label: "Popular" },
  ];

  const [selectedFood] = useState<foodItemsDataType | undefined>(() => {
    try {
      const savedFoodItems = JSON.parse(localStorage.getItem("foodItems") || "[]");
      return savedFoodItems.find(
        (food: foodItemsDataType) => food.id === Number(id)
      );
    } catch (error) {
      console.error("Unable to read food items:", error);
      return undefined;
    }
  });

  const [allFoodData, setAllFoodData] = useState({
    food_name: selectedFood?.food_name || "",
    food_category: selectedFood?.food_category || "",
    food_cuisine: selectedFood?.food_cuisine || "",
    food_price: String(selectedFood?.food_price ?? ""),
    food_description: selectedFood?.food_description || "",
    food_image: selectedFood?.food_image || "",
    food_diet: selectedFood?.food_diet || "",
    food_tags: selectedFood?.food_tags || [],
  });

  const [errors, setErrors] = useState<FoodErrors>({});

  const AllFoodDetails = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const name = e.target.name;
    const value = e.target.value;

    if (name !== "food_tags") {
      setAllFoodData({ ...allFoodData, [name]: value });
      setErrors({ ...errors, [name]: undefined });
    } else {
      const updatedTags = allFoodData.food_tags.includes(value)
        ? allFoodData.food_tags.filter((tag) => tag !== value)
        : [...allFoodData.food_tags, value];

      setAllFoodData({ ...allFoodData, food_tags: updatedTags });
      setErrors({
        ...errors,
        food_tags: updatedTags.length === 0 ? errors.food_tags : undefined,
      });
    }
  };

  const validationError: {
    name: Exclude<keyof FoodErrors, "food_tags">;
    message: string;
  }[] = [
    { name: "food_name", message: "Food name is required" },
    { name: "food_category", message: "Category is required" },
    { name: "food_cuisine", message: "Cuisine is required" },
    { name: "food_price", message: "Price is required" },
    { name: "food_description", message: "Description is required" },
    { name: "food_image", message: "Image is required" },
    { name: "food_diet", message: "Diet is required" },
  ];

  const validateForm = () => {
    const newErrors: FoodErrors = {};

    validationError.forEach((field) => {
      if (!allFoodData[field.name].trim()) {
        newErrors[field.name] = field.message;
      }
    });

    if (allFoodData.food_tags.length === 0) {
      newErrors.food_tags = "Please select at least one food tag";
    }

    return newErrors;
  };

  const SubmitFoodForm = (e: React.FormEvent) => {
    e.preventDefault();

    const formErrors = validateForm();
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) return;

    try {
      const savedFoodItems: foodItemsDataType[] = JSON.parse(
        localStorage.getItem("foodItems") || "[]"
      );

      const updatedFoodItem: foodItemsDataType = {
        id: Number(id),
        food_name: allFoodData.food_name,
        food_category: allFoodData.food_category,
        food_cuisine: allFoodData.food_cuisine,
        food_price: allFoodData.food_price,
        food_description: allFoodData.food_description,
        food_image: allFoodData.food_image,
        food_diet: allFoodData.food_diet,
        food_tags: allFoodData.food_tags,
      };

      const updatedFoodItems = savedFoodItems.map((food) =>
        food.id === Number(id) ? updatedFoodItem : food
      );

      localStorage.setItem("foodItems", JSON.stringify(updatedFoodItems));
      
      // Navigate back to the Details page after saving
      navigate(`/details/${id}`); 
    } catch (error) {
      console.error("Unable to update food item:", error);
    }
  };

  if (!selectedFood) {
    return <Navigate to="/view" replace />;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8 border-b-2 border-orange-100 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#2D1B0E] sm:text-4xl">
          Edit Food <span className="text-[#FF6B35]">Item</span>
        </h1>
        <p className="mt-3 text-base text-gray-600">
          Update the details below to modify your food item.
        </p>
      </div>

      <form onSubmit={SubmitFoodForm} className="space-y-8">
        {/* Card 1: Basic Information */}
        <div className="overflow-hidden rounded-3xl border-2 border-orange-100 bg-white shadow-sm">
          <div className="border-b-2 border-orange-100 bg-[#FFF8F0] px-6 py-4">
            <h2 className="text-lg font-bold text-[#2D1B0E]">Basic Information</h2>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Food Name <span className="text-[#FF6B35]">*</span>
                </label>
                <input
                  type="text"
                  name="food_name"
                  value={allFoodData.food_name}
                  onChange={AllFoodDetails}
                  placeholder="e.g., Spicy Tuna Sushi Roll"
                  className={`w-full rounded-xl border-2 px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_name
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                      : "border-orange-100 bg-[#FFF8F0] text-[#2D1B0E] focus:border-[#FF6B35] focus:bg-white focus:ring-orange-500/10"
                  }`}
                />
                {errors.food_name && <p className="mt-1.5 text-sm font-medium text-red-500">{errors.food_name}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Food Category <span className="text-[#FF6B35]">*</span>
                </label>
                <select
                  name="food_category"
                  value={allFoodData.food_category}
                  onChange={AllFoodDetails}
                  className={`w-full rounded-xl border-2 px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_category
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                      : "border-orange-100 bg-[#FFF8F0] text-[#2D1B0E] focus:border-[#FF6B35] focus:bg-white focus:ring-orange-500/10"
                  }`}
                >
                  <option value="">Select a category</option>
                  {foodCategories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
                {errors.food_category && <p className="mt-1.5 text-sm font-medium text-red-500">{errors.food_category}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Cuisine Type <span className="text-[#FF6B35]">*</span>
                </label>
                <select
                  name="food_cuisine"
                  value={allFoodData.food_cuisine}
                  onChange={AllFoodDetails}
                  className={`w-full rounded-xl border-2 px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_cuisine
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                      : "border-orange-100 bg-[#FFF8F0] text-[#2D1B0E] focus:border-[#FF6B35] focus:bg-white focus:ring-orange-500/10"
                  }`}
                >
                  <option value="">Select a cuisine</option>
                  {cuisineTypes.map((cuisine) => (
                    <option key={cuisine.value} value={cuisine.value}>
                      {cuisine.label}
                    </option>
                  ))}
                </select>
                {errors.food_cuisine && <p className="mt-1.5 text-sm font-medium text-red-500">{errors.food_cuisine}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Price (₹) <span className="text-[#FF6B35]">*</span>
                </label>
                <input
                  type="number"
                  name="food_price"
                  value={allFoodData.food_price}
                  onChange={AllFoodDetails}
                  placeholder="0.00"
                  className={`w-full rounded-xl border-2 px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_price
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                      : "border-orange-100 bg-[#FFF8F0] text-[#2D1B0E] focus:border-[#FF6B35] focus:bg-white focus:ring-orange-500/10"
                  }`}
                />
                {errors.food_price && <p className="mt-1.5 text-sm font-medium text-red-500">{errors.food_price}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Description <span className="text-[#FF6B35]">*</span>
                </label>
                <textarea
                  name="food_description"
                  value={allFoodData.food_description}
                  onChange={AllFoodDetails}
                  rows={3}
                  placeholder="A short description of the food..."
                  className={`w-full rounded-xl border-2 px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_description
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                      : "border-orange-100 bg-[#FFF8F0] text-[#2D1B0E] focus:border-[#FF6B35] focus:bg-white focus:ring-orange-500/10"
                  }`}
                />
                {errors.food_description && <p className="mt-1.5 text-sm font-medium text-red-500">{errors.food_description}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Food Image */}
        <div className="overflow-hidden rounded-3xl border-2 border-orange-100 bg-white shadow-sm">
          <div className="border-b-2 border-orange-100 bg-[#FFF8F0] px-6 py-4">
            <h2 className="text-lg font-bold text-[#2D1B0E]">Food Image</h2>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex-1">
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Image URL <span className="text-[#FF6B35]">*</span>
                </label>

                <input
                  type="text"
                  name="food_image"
                  value={allFoodData.food_image}
                  onChange={(e) => {
                    AllFoodDetails(e);
                    setPreviewError(false);
                  }}
                  placeholder="Paste a direct image URL..."
                  className={`w-full rounded-xl border-2 px-4 py-3 text-sm transition-all focus:outline-none focus:ring-4 ${
                    errors.food_image
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                      : "border-orange-100 bg-[#FFF8F0] text-[#2D1B0E] focus:border-[#FF6B35] focus:bg-white focus:ring-orange-500/10"
                  }`}
                />

                <p className="mt-2 text-xs font-medium text-gray-500">
                  Provide a direct link to a high-quality image (JPG, PNG).
                </p>
                {errors.food_image && <p className="mt-1.5 text-sm font-medium text-red-500">{errors.food_image}</p>}
              </div>

              {/* Image Preview */}
              <div className="group relative mt-2 h-48 w-full shrink-0 overflow-hidden rounded-2xl border-2 border-dashed border-orange-200 bg-[#FFF8F0] shadow-sm transition-all duration-300 hover:border-[#FF6B35] sm:h-62.5 sm:w-62.5">
                {allFoodData.food_image ? (
                  !previewError ? (
                    <img
                      src={allFoodData.food_image}
                      alt="Food Preview"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={() => setPreviewError(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                      <svg className="mb-2 h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span className="text-sm font-bold text-red-500">Failed to load image</span>
                    </div>
                  )
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                    <svg className="mb-3 h-10 w-10 text-orange-300 transition-colors group-hover:text-[#FF6B35]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm font-bold text-[#2D1B0E] transition-colors group-hover:text-[#FF6B35]">Image Preview</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Preferences & Tags */}
        <div className="overflow-hidden rounded-3xl border-2 border-orange-100 bg-white shadow-sm">
          <div className="border-b-2 border-orange-100 bg-[#FFF8F0] px-6 py-4">
            <h2 className="text-lg font-bold text-[#2D1B0E]">Preferences & Characteristics</h2>
          </div>

          <div className="space-y-8 p-6 sm:p-8">
            {/* Dietary Preference */}
            <div>
              <label className="mb-4 block text-sm font-bold text-[#2D1B0E]">
                Dietary Preference <span className="text-[#FF6B35]">*</span>
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                {dietOptions.map((diet) => (
                  <label
                    key={diet.value}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3.5 transition-all ${
                      errors.food_diet ? "border-red-500" : "border-orange-100"
                    } hover:border-[#FF6B35] hover:bg-[#FFF8F0] ${
                      allFoodData.food_diet === diet.value ? "border-[#FF6B35] bg-[#FFF8F0] shadow-sm" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="food_diet"
                      value={diet.value}
                      checked={allFoodData.food_diet === diet.value}
                      onChange={AllFoodDetails}
                      className="h-4 w-4 border-gray-300 text-[#FF6B35] focus:ring-[#FF6B35]"
                    />
                    <span className="text-sm font-bold text-[#2D1B0E]">{diet.label}</span>
                  </label>
                ))}
              </div>
              {errors.food_diet && <p className="mt-2 text-sm font-medium text-red-500">{errors.food_diet}</p>}
            </div>

            {/* Food Tags */}
            <div>
              <label className="mb-4 block text-sm font-bold text-[#2D1B0E]">
                Food Tags <span className="text-[#FF6B35]">*</span>
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
                {foodTags.map((tag) => (
                  <label
                    key={tag.value}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3.5 transition-all ${
                      errors.food_tags ? "border-red-500" : "border-orange-100"
                    } hover:border-[#FF6B35] hover:bg-[#FFF8F0] ${
                      allFoodData.food_tags.includes(tag.value) ? "border-[#FF6B35] bg-[#FFF8F0] shadow-sm" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="food_tags"
                      value={tag.value}
                      checked={allFoodData.food_tags.includes(tag.value)}
                      onChange={AllFoodDetails}
                      className="h-4 w-4 rounded border-gray-300 text-[#FF6B35] focus:ring-[#FF6B35]"
                    />
                    <span className="text-sm font-bold text-[#2D1B0E]">{tag.label}</span>
                  </label>
                ))}
              </div>
              {errors.food_tags && <p className="mt-2 text-sm font-medium text-red-500">{errors.food_tags}</p>}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col-reverse justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-xl border-2 border-orange-100 bg-white px-8 py-3.5 text-sm font-bold text-[#2D1B0E] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#FF6B35] hover:bg-[#FFF8F0] hover:text-[#FF6B35] active:scale-95"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-8 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg shadow-orange-300/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-400/60 active:scale-95"
          >
            <svg
              className="relative h-4 w-4 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 7v5h-5" />
              <path d="M19 12a7 7 0 1 1-2.05-4.95L20 12" />
            </svg>
            <span className="relative">Update Food Item</span>
          </button>
        </div>
      </form>
    </div>
  );
}