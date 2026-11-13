// import React from 'react'
// import './section.css'
// const Section = () => {
//   return (
//     <section className='section'>
//        <div className='item'>
//         <button>Все</button>
//         <button>Мясные</button>
//         <button>Вегетарианская</button>
//         <button>Гриль</button>
//         <button>Острые</button>
//         <button>Закрытие</button>
//         </div> 
//         <div className='item-btn'>
// <h3>Сортировка по:</h3>
// <span onClick={toggleModal}>популярности(desc)</span>
//         </div>
//         <div style={modalStyle}>
//           <div style={modalContentStyle}>
//             <p>Это модальное окно!</p>
//             <button onClick={toggleModal}>Закрыть</button>
//           </div>
//         </div>
//     </section>
//   )
// }
// const modalStyle = {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     width: "100%",
//     height: "100%",
//     backgroundColor: "rgba(0, 0, 0, 0.5)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   };
  
//   const modalContentStyle = {
//     backgroundColor: "#fff",
//     padding: "20px",
//     borderRadius: "8px",
//     textAlign: "center",
//   };
  
// //   export default App;

// export default Section
// import  { useState } from "react";
import "./section.css";
import SortMenu from "../fex";

const Section = () => {
  // const [isModalOpen, setIsModalOpen] = useState(false);

  // const toggleModal = () => {
  //   setIsModalOpen(!isModalOpen); 
  // };

  return (
    <section className="section">
      <div className="item">
        <button>Все</button>
        <button>Мясные</button>
        <button>Вегетарианская</button>
        <button>Гриль</button>
        <button>Острые</button>
        <button>Закрытие</button>
      </div>
      <div className="item-btn">
        <h3><SortMenu /></h3>
      </div>
    </section>
  );
};

// const modalStyle = {
//   position: "relative",
//   top: 217,
//   left: 1000,
//   width: '',
//   height: '',
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   zIndex: 1000,
// };

// const modalContentStyle = {
//   backgroundColor: "#fff",
//   padding: "20px",
//   width: 165,
//   height: 300,
// //   borderRadius: "8px",
//   textAlign: "center",
// };

export default Section;
