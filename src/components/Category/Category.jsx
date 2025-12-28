import Style from "./Category.module.css";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { getCategories } from "../../Services/Categories";
function Category() {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const allCategories = async () => {
      const categories = await getCategories();
      setCategories(categories);
    };
    allCategories();
  }, []);
  const navigate = useNavigate();
  return (
    <>
      <h1 className=" bg-linear-to-r from-[#F29526] to-[#c90519] bg-clip-text text-transparent font-[Pacifico]  font-bold text-4xl">
        Learn, Cook, Eat Your Food
      </h1>

      <select
        className=" sm:hidden bg-white w-full p-2 rounded-lg border border-gray-500  mt-8 "
        name="category"
        id="category"
        onChange={(e) => {
          navigate(`/category/${e.target.value}`);
        }}
      >
        {categories.map((c) => {
          return (
            <option key={c.idCategory}>
              <NavLink
                to={`/category/${c.strCategory}`}
                className="transition-all duration-300  border  hover:shadow-lg hover:shadow-black/20 text-[#7E7280] border-gray-400/30 rounded-2xl py-2 px-3 "
              >
                {c.strCategory}
              </NavLink>
            </option>
          );
        })}
      </select>

      <ul className="hidden  sm:flex flex-wrap items-center gap-5 mt-8 ">
        {categories.map((c) => {
          return (
            <li key={c.idCategory}>
              <NavLink
                to={`/category/${c.strCategory}`}
                className={({ isActive }) =>
                  `transition-all duration-300  border  hover:shadow-lg hover:shadow-black/20 text-[#7E7280] border-gray-400/30 rounded-2xl py-2 px-3 ${
                    isActive
                      ? `bg-black text-white `
                      : `hover:text-black/70 hover:bg-white `
                  }`
                }
              >
                {c.strCategory}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default Category;
