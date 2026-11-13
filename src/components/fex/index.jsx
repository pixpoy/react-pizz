import  { useState } from "react";
import "./style.css";

const SortMenu = () => {
  const [isOpen, setIsOpen] = useState(false); 
  const [selectedSort, setSelectedSort] = useState("популярности (desc)"); 

  const toggleDropdown = () => setIsOpen(!isOpen);

  const sortOptions = [
    "популярности (desc)",
    "популярности (asc)",
    "цене (desc)",
    "цене (asc)",
    "алфавиту (desc)",
    "алфавиту (asc)",
  ];

  const handleSortSelection = (option) => {
    setSelectedSort(option);
    setIsOpen(false);
  };

  return (
    <div className="sort-menu">
      <h3>Сортировка по:</h3>
      <span className="sort-selected" onClick={toggleDropdown}>
        {selectedSort}
      </span>

      {isOpen && (
        <ul className="dropdown-menu">
          {sortOptions.map((option, index) => (
            <li
              key={index}
              onClick={() => handleSortSelection(option)}
              className={option === selectedSort ? "active" : ""}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SortMenu;
