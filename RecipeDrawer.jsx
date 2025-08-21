import React from "react";

export default function RecipeDrawer({ recipe, onClose }) {
  return (
    <div className="fixed top-0 right-0 w-96 h-full bg-white shadow-lg p-4 overflow-y-auto">
      <button onClick={onClose} className="mb-4 text-red-500">Close</button>
      <h2 className="text-xl font-bold mb-2">{recipe.title}</h2>
      <p className="mb-2">{recipe.description}</p>
      <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
      <p><strong>Rating:</strong> {recipe.rating}</p>
      <p><strong>Total Time:</strong> {recipe.totalTime} mins</p>
      <p><strong>Serves:</strong> {recipe.serves}</p>
      <p><strong>Calories:</strong> {recipe.calories}</p>
    </div>
  );
}
