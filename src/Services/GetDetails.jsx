import axios from "axios";
import { useNavigate } from "react-router-dom";

export async function getDetails(id) {
  const {
    data: { meals },
  } =
    await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}
`);
  return meals;
}
