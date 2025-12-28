import React, { useEffect, useState } from "react";
import Style from "./MealsCards.module.css";
import img from "../../assets/0s80wo1764374393.jpg";
import { getCategories } from "../../Services/Categories";
import { Meals } from "../../Services/Meals";
import { useNavigate, useParams } from "react-router-dom";

function MealsCards() {
  const [meals, setMeals] = useState([]);
  const { name } = useParams();
  let navigate = useNavigate();
  useEffect(() => {
    const getMeals = async () => {
      const meals = await Meals(name);
      setMeals(meals);
    };
    getMeals();
  }, [name]);

  return (
    <>
      {meals.length === 0 ? (
        <div className="absolute inset-0 flex justify-center items-center">
          <i className="fa-solid fa-spinner fa-spin text-9xl"></i>
        </div>
      ) : (
        <div className="cards py-5">
          <div className="grid  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {meals.slice(0, 25).map((m) => {
              return (
                <div key={m.idMeal} className="card p-10">
                  <div className="content transition-all duration-500 hover:shadow-2xl hover:scale-[1.1] group bg-[#FFFFFF] text-center py-4 px-6 rounded-3xl">
                    <img
                      className="w-full group-hover:rotate-360 transition-all duration-500 rounded-full shadow-2xl relative -top-9"
                      src={m.strMealThumb}
                      alt=""
                    />
                    <h2 className="font-bold">
                      {m.strMeal.split(" ").slice(0, 2).join(" ")}
                    </h2>
                    <p className="text-[#059669] flex justify-center items-center gap-1 mb-2">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        stroke-width="0"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zM4 12c0-.899.156-1.762.431-2.569L6 11l2 2v2l2 2 1 1v1.931C7.061 19.436 4 16.072 4 12zm14.33 4.873C17.677 16.347 16.687 16 16 16v-1a2 2 0 0 0-2-2h-4v-3a2 2 0 0 0 2-2V7h1a2 2 0 0 0 2-2v-.411C17.928 5.778 20 8.65 20 12a7.947 7.947 0 0 1-1.67 4.873z"></path>
                      </svg>
                      Uruguayan
                    </p>
                    <button
                      onClick={() => {
                        navigate(`/mealdetails/${m.idMeal}`)
                        
                      }}
                      className="px-5 py-2 transition-all duration-300 hover:scale-[1.1] hover:bg-[#059669] rounded-3xl cursor-pointer bg-[#21BA75] font-bold text-white"
                    >
                      View Recipe
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

export default MealsCards;
