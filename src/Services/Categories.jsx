import axios from "axios";

export async function getCategories() {
  const {
    data: { categories },
  } = await axios.get("https://www.themealdb.com/api/json/v1/1/categories.php");
  return categories;
}
