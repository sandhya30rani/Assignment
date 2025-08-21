export async function fetchRecipes() {
  const res = await fetch("http://localhost:8080/api/recipes");
  return res.json();
}

export async function searchRecipes(params) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch("http://localhost:8080/api/recipes/search?" + query);
  return res.json();
}
