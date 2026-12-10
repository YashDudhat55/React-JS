import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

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

// When we click card the details page open
export default function DetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [food, setFood] = useState<FoodItem | null>(null);

    useEffect(() => {
        const savedFoodItems = localStorage.getItem("foodItems");
        if (savedFoodItems) {
            try {
                const items: FoodItem[] = JSON.parse(savedFoodItems);
                const foundItem = items.find((item) => item.id.toString() === id);
                if (foundItem) {
                    setFood(foundItem);
                }
            } catch (error) {
                console.error("Failed to parse food items", error);
            }
        }
    }, [id]);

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

    if (!food) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-[#2D1B0E]">Food item not found</h2>
                <button
                    onClick={() => navigate("/")}
                    className="mt-6 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition-all hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="mb-6 flex items-center gap-2 rounded-xl border-2 border-orange-100 bg-white px-4 py-2 text-sm font-bold text-[#2D1B0E] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#FF6B35] hover:bg-[#FFF8F0] hover:text-[#FF6B35] active:scale-95"
            >
                <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back
            </button>

            {/* Main Card Container */}
            <div className="overflow-hidden rounded-3xl border-2 border-orange-100 bg-white shadow-xl shadow-orange-100/30">
                <div className="grid grid-cols-1 md:grid-cols-2">

                    {/* Left Side: Image */}
                    <div className="relative h-64 md:h-full min-h-[400px] bg-[#FFF8F0]">
                        {food.food_image ? (
                            <img
                                src={food.food_image}
                                alt={food.food_name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-8xl">
                                🍽️
                            </div>
                        )}

                        {/* Diet Badge on Image */}
                        <div className="absolute left-6 top-6">
                            <span
                                className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-1.5 text-xs font-bold uppercase tracking-wider shadow-md backdrop-blur-md ${getDietBadgeStyle(
                                    food.food_diet
                                )}`}
                            >
                                <span className="h-2 w-2 rounded-full bg-current opacity-70" />
                                {food.food_diet}
                            </span>
                        </div>
                    </div>

                    {/* Right Side: Details */}
                    <div className="flex flex-col p-8 md:p-10">
                        {/* Category & Cuisine */}
                        <div className="mb-4 flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center rounded-lg bg-[#FFF8F0] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FF6B35]">
                                {food.food_category}
                            </span>
                            <span className="text-sm font-semibold text-gray-400">
                                • {food.food_cuisine} Cuisine
                            </span>
                        </div>

                        {/* Name & Price */}
                        <h1 className="text-4xl font-extrabold tracking-tight text-[#2D1B0E]">
                            {food.food_name}
                        </h1>
                        <div className="mt-4 flex items-center gap-2">
                            <span className="text-3xl font-extrabold text-[#FF6B35]">
                                ₹{Number(food.food_price || 0).toFixed(2)}
                            </span>
                        </div>

                        {/* Divider */}
                        <hr className="my-6 border-orange-100" />

                        {/* Description */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">
                                Description
                            </h3>
                            <p className="mt-2 leading-relaxed text-gray-600">
                                {food.food_description || "No description provided for this item."}
                            </p>
                        </div>

                        {/* Tags */}
                        {food.food_tags && food.food_tags.length > 0 && (
                            <div className="mt-8">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">
                                    Tags
                                </h3>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {food.food_tags.map((tag, index) => (
                                        <span
                                            key={`${food.id}-${tag}-${index}`}
                                            className="inline-flex items-center rounded-md border border-orange-100 bg-[#FFF8F0] px-3 py-1 text-sm font-semibold text-[#2D1B0E]"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Action Button */}
                        <div className="mt-auto pt-10">
                            <button
                                type="button"
                                onClick={() => navigate(`/update/${food.id}`)}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-300/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-400/60 active:scale-95"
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
                                Edit Food Item
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}