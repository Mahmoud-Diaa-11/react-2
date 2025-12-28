import React, { useEffect, useState } from "react";
import Style from "./MealDetails.module.css";
import img from "../../assets/0s80wo1764374393.jpg";
import { getDetails } from "../../Services/GetDetails";
import { useParams } from "react-router-dom";

function MealDetails() {
  let { id } = useParams();
  const [details, setDetails] = useState([]);

  useEffect(() => {
    const mealDetails = async () => {
      const data = await getDetails(id);
      setDetails(data);
    };
    mealDetails();
  }, [id]);
  if (details.length === 0)
    return (
      <div className="absolute inset-0 flex justify-center items-center">
        <i className="fa-solid fa-spinner fa-spin text-9xl"></i>
      </div>
    );
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = details[0][`strIngredient${i}`];
    const measure = details[0][`strMeasure${i}`];
    if (ingredient && measure !== "") {
      ingredients.push({ ingredient, measure });
    }
  }

  return (
    <>
      <div className="meals-details">
        <h1 className="text-5xl font-[pacifico] py-6  font-bold">
          {details[0].strMeal}
        </h1>
        <div className="grid lg:grid-cols-3">
          <div className="img-detail p-5">
            <div className="content">
              <img src={details[0].strMealThumb} alt="" />
              <div className="btns mt-4 text-center">
                <button className="bg-red-700 px-4 py-2 rounded-lg text-white">
                  <i className="fa-brands fa-youtube"></i>
                  <a target="_blank" href={details[0].strYoutube}>
                    youtube
                  </a>
                </button>
                <button className="bg-[#21BA75] ml-3 px-4 py-2 text-white rounded-lg">
                  <i className="fa-solid fa-globe"></i>
                  <a
                    target="_blank"
                    href={
                      details[0].strSource == "" || null
                        ? ""
                        : details[0].strSource
                    }
                  >
                    Source
                  </a>
                </button>
              </div>
            </div>
          </div>
          <div className="details p-5">
            <div className="content">
              <p>{details[0].strInstructions}</p>
            </div>
          </div>
          <div className="ingredients p-5">
            <div className="content p-4 bg-white shadow-lg rounded-2xl">
              <h3 className="border-b-6 p-2 text-2xl border-[#F4F2EE] font-bold">
                Ingredients
              </h3>
              <ul className="py-3">
                {ingredients.map((i, index) => {
                  return (
                    <li
                      key={index}
                      className=" border-b-3 p-2  border-[#F4F2EE] flex justify-between items-center"
                    >
                      <span>{i.ingredient}:</span> <span>{i.measure}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MealDetails;
