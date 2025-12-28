import axios from "axios";
import { useParams } from "react-router-dom";

export async function Meals(name) {
  const {
    data: { meals },
  } = await axios.get(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`
  );
  return meals;
}
