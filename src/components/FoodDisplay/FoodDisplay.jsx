import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category, search = "" }) => {
  const { food_list } = useContext(StoreContext);

  const text = search.toLowerCase().trim();
  const words = text.split(" ").filter(Boolean);

  const filteredFoods = food_list.filter((item) => {
    const matchCategory =
      category === "All" || category === item.category;

    const matchSearch =
      words.length === 0 ||
      words.every((word) =>
        item.name.toLowerCase().includes(word)
      );

    return matchCategory && matchSearch;
  });

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>

      <div className="food-display-list">
        {filteredFoods.map((item) => (
          <FoodItem
            key={item._id}
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default FoodDisplay;
