import React, { useEffect, useState } from "react";
import { fetchRecipes, searchRecipes } from "./api";
import RecipeDrawer from "./RecipeDrawer";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchRecipes().then(setRecipes);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Recipes</h1>
      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="border px-2">Title</th>
            <th className="border px-2">Cuisine</th>
            <th className="border px-2">Rating</th>
            <th className="border px-2">Total Time</th>
            <th className="border px-2">Serves</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map(r => (
            <tr key={r.id} onClick={() => setSelected(r)} className="cursor-pointer hover:bg-gray-100">
              <td className="border px-2">{r.title}</td>
              <td className="border px-2">{r.cuisine}</td>
              <td className="border px-2">{r.rating}</td>
              <td className="border px-2">{r.totalTime}</td>
              <td className="border px-2">{r.serves}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {selected && <RecipeDrawer recipe={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
