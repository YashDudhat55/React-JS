import { useState } from "react";

export default function AddFood() {
  const [previewError, setPreviewError] = useState(false);

  // Array Inputs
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
  ];

  // Full tag list from file 1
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

  // Interface of all fields for datatype
  interface foodItemsDataType {
    id: number;
    food_name: string;
    food_category: string;
    food_cuisine: string;
    food_price: string;
    food_description: string;
    food_image: string;
    food_diet: string;
    food_tags: string[];
  }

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

  const [allFoodData, setAllFoodData] = useState({
    food_name: "",
    food_category: "",
    food_cuisine: "",
    food_price: "",
    food_description: "",
    food_image: "",
    food_diet: "",
    food_tags: [] as string[],
  });


  // Validatoin Error message
  const [errors, setErrors] = useState<FoodErrors>({});

  const AllFoodDetails = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const name = e.target.name;
    const value = e.target.value;

    if (name !== "food_tags") {
      setAllFoodData({ ...allFoodData, [name]: value });
      setErrors({ ...errors, [name]: undefined });
      if (name === "food_image") setPreviewError(false);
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

  // Full validation list from file 1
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
    const formErrors: FoodErrors = {};

    validationError.forEach((field) => {
      if (!allFoodData[field.name].trim()) {
        formErrors[field.name] = field.message;
      }
    });

    if (allFoodData.food_tags.length === 0) {
      formErrors.food_tags = "Please select at least one food tag";
    }

    return formErrors;
  };

  // Error border class — now typed against FoodErrors
  const errorClass = (field: keyof FoodErrors) =>
    errors[field]
      ? "!border-red-400 bg-red-50 focus:!border-red-500 focus:ring-red-100"
      : "";

  const errorText = (field: keyof FoodErrors) =>
    errors[field] ? (
      <p className="mt-2 text-xs font-medium text-red-500">{errors[field]}</p>
    ) : null;

  const SubmitFoodForm = (e: React.FormEvent) => {
    e.preventDefault();

    const formErrors = validateForm();
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) return;

    const foodItem: foodItemsDataType = {
      id: Math.floor(10000 + Math.random() * 90000),
      food_name: allFoodData.food_name,
      food_category: allFoodData.food_category,
      food_cuisine: allFoodData.food_cuisine,
      food_price: allFoodData.food_price,
      food_description: allFoodData.food_description,
      food_image: allFoodData.food_image,
      food_diet: allFoodData.food_diet,
      food_tags: allFoodData.food_tags,
    };

    try {
      const savedFoodItems = JSON.parse(localStorage.getItem("foodItems") || "[]");
      const updatedFoodItems = Array.isArray(savedFoodItems) ? savedFoodItems : [];

      updatedFoodItems.push(foodItem);
      localStorage.setItem("foodItems", JSON.stringify(updatedFoodItems));

      console.log("Food saved successfully:", foodItem);
      alert("Food item added successfully!");

      // Form Set  after save it reset
      setAllFoodData({
        food_name: "",
        food_category: "",
        food_cuisine: "",
        food_price: "",
        food_description: "",
        food_image: "",
        food_diet: "",
        food_tags: [],
      });
      setPreviewError(false);
      setErrors({});
    } catch (error) {
      console.error("Unable to save food items in localStorage:", error);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-10 text-center sm:text-left border-b-2 border-orange-100 pb-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#2D1B0E]">
          Add New <span className="text-[#FF6B35]">Food</span>
        </h1>
        <p className="mt-3 text-base text-gray-600">
          Fill in the details below to add a new delicious item to your menu.
        </p>
      </div>

      <form onSubmit={SubmitFoodForm} className="space-y-10">
        {/* --- SEAMLESS LAYOUT --- */}
        <div className="flex flex-col gap-10 lg:flex-row">
          {/* Left Column: Image */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-24">
              <label className="mb-3 block text-base font-bold text-[#2D1B0E]">
                Food Image
              </label>

              <div className="relative h-80 w-full overflow-hidden rounded-3xl border-4 border-dashed border-orange-200 bg-white shadow-sm transition-all duration-300 hover:border-[#FF6B35] group">
                {allFoodData.food_image ? (
                  !previewError ? (
                    <img
                      src={allFoodData.food_image}
                      alt="Food Preview"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={() => setPreviewError(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-red-50">
                      <svg
                        className="mb-3 h-10 w-10 text-red-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                      <span className="text-sm font-bold text-red-500">
                        Invalid Image URL
                      </span>
                      <span className="mt-1 text-xs text-gray-500">
                        Please check the link and try again.
                      </span>
                    </div>
                  )
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-[#FFF8F0]">
                    <div className="mb-4 rounded-full bg-orange-100 p-4 transition-transform group-hover:scale-110 group-hover:bg-orange-200">
                      <svg
                        className="h-8 w-8 text-[#FF6B35]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <span className="text-sm font-bold text-[#2D1B0E]">
                      Upload a Photo
                    </span>
                    <span className="mt-1 text-xs text-gray-500">
                      Paste a direct image URL below
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4">
                <input
                  type="text"
                  name="food_image"
                  value={allFoodData.food_image}
                  onChange={AllFoodDetails}
                  placeholder="https://images.unsplash.com/..."
                  className={`w-full rounded-xl border-2 border-orange-100 bg-[#FFF8F0] px-4 py-3 text-sm text-[#2D1B0E] transition-all focus:border-[#FF6B35] focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/10 ${errorClass(
                    "food_image"
                  )}`}
                />
                {errorText("food_image")}
              </div>
            </div>
          </div>

          {/* Right Column: Form Fields */}
          <div className="w-full space-y-8 lg:w-2/3">
            {/* Basic Info */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Food Name
                </label>
                <input
                  type="text"
                  name="food_name"
                  value={allFoodData.food_name}
                  onChange={AllFoodDetails}
                  placeholder="e.g., Spicy Tuna Sushi Roll"
                  className={`w-full rounded-xl border-2 border-orange-100 bg-white px-4 py-3 text-sm text-[#2D1B0E] shadow-sm transition-all focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-orange-500/10 ${errorClass(
                    "food_name"
                  )}`}
                />
                {errorText("food_name")}
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Category
                </label>
                <select
                  name="food_category"
                  value={allFoodData.food_category}
                  onChange={AllFoodDetails}
                  className={`w-full rounded-xl border-2 border-orange-100 bg-white px-4 py-3 text-sm text-[#2D1B0E] shadow-sm transition-all focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-orange-500/10 ${errorClass(
                    "food_category"
                  )}`}
                >
                  <option value="">Select a category</option>
                  {foodCategories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
                {errorText("food_category")}
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Cuisine Type
                </label>
                <select
                  name="food_cuisine"
                  value={allFoodData.food_cuisine}
                  onChange={AllFoodDetails}
                  className={`w-full rounded-xl border-2 border-orange-100 bg-white px-4 py-3 text-sm text-[#2D1B0E] shadow-sm transition-all focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-orange-500/10 ${errorClass(
                    "food_cuisine"
                  )}`}
                >
                  <option value="">Select a cuisine</option>
                  {cuisineTypes.map((cuisine) => (
                    <option key={cuisine.value} value={cuisine.value}>
                      {cuisine.label}
                    </option>
                  ))}
                </select>
                {errorText("food_cuisine")}
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Price ($)
                </label>
                <input
                  type="number"
                  name="food_price"
                  value={allFoodData.food_price}
                  onChange={AllFoodDetails}
                  placeholder="0.00"
                  className={`w-full rounded-xl border-2 border-orange-100 bg-white px-4 py-3 text-sm text-[#2D1B0E] shadow-sm transition-all focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-orange-500/10 ${errorClass(
                    "food_price"
                  )}`}
                />
                {errorText("food_price")}
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-[#2D1B0E]">
                  Description
                </label>
                <textarea
                  name="food_description"
                  value={allFoodData.food_description}
                  onChange={AllFoodDetails}
                  rows={3}
                  placeholder="A short description of the food..."
                  className={`w-full resize-none rounded-xl border-2 border-orange-100 bg-white px-4 py-3 text-sm text-[#2D1B0E] shadow-sm transition-all focus:border-[#FF6B35] focus:outline-none focus:ring-4 focus:ring-orange-500/10 ${errorClass(
                    "food_description"
                  )}`}
                ></textarea>
                {errorText("food_description")}
              </div>
            </div>

            {/* Diet & Tags Area */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border-2 border-orange-100">
              {/* Dietary Preference */}
              <div className="mb-8">
                <label className="mb-4 block text-sm font-bold text-[#2D1B0E]">
                  Dietary Preference
                </label>
                <div className="flex flex-wrap gap-3">
                  {dietOptions.map((diet) => (
                    <label
                      key={diet.value}
                      className={`flex cursor-pointer items-center gap-2 rounded-full border-2 border-orange-100 bg-[#FFF8F0] px-4 py-2 transition-all hover:border-[#FF6B35] has-checked:border-[#FF6B35] has-checked:bg-[#FF6B35] has-checked:text-white ${errorClass(
                        "food_diet"
                      )}`}
                    >
                      <input
                        type="radio"
                        name="food_diet"
                        value={diet.value}
                        checked={allFoodData.food_diet === diet.value}
                        onChange={AllFoodDetails}
                        className="hidden"
                      />
                      <span className="text-sm font-semibold">{diet.label}</span>
                    </label>
                  ))}
                </div>
                {errorText("food_diet")}
              </div>

              {/* Food Tags */}
              <div>
                <label className="mb-4 block text-sm font-bold text-[#2D1B0E]">
                  Flavor Tags
                </label>
                <div className="flex flex-wrap gap-3">
                  {foodTags.map((tag) => (
                    <label
                      key={tag.value}
                      className={`flex cursor-pointer items-center gap-2 rounded-full border-2 border-orange-100 bg-[#FFF8F0] px-4 py-2 transition-all hover:border-[#FF6B35] has-checked:border-[#FF6B35] has-checked:bg-[#FF6B35] has-checked:text-white ${errorClass(
                        "food_tags"
                      )}`}
                    >
                      <input
                        type="checkbox"
                        name="food_tags"
                        value={tag.value}
                        checked={allFoodData.food_tags.includes(tag.value)}
                        onChange={AllFoodDetails}
                        className="hidden"
                      />
                      <span className="text-sm font-semibold">{tag.label}</span>
                    </label>
                  ))}
                </div>
                {errorText("food_tags")}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col-reverse justify-end gap-4 pt-4 sm:flex-row">
              <button
                type="reset"
                onClick={() => {
                  setAllFoodData({
                    food_name: "",
                    food_category: "",
                    food_cuisine: "",
                    food_price: "",
                    food_description: "",
                    food_image: "",
                    food_diet: "",
                    food_tags: [],
                  });
                  setErrors({});
                  setPreviewError(false);
                }}
                className="rounded-xl border-2 border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-600 transition-all hover:bg-gray-50 hover:text-gray-900 active:scale-95"
              >
                Reset Form
              </button>
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-8 py-3 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-400/60 active:scale-95">
                Save Food Item
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}