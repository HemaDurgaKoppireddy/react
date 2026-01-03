// import { useState,useEffect } from "react";
// // import reactLogo from "./assets/react.svg";
// // import viteLogo from "/vite.svg";
// // import "./App.css";
// // import MyComponent from './MyComponent'
// // import FormComponent from './FormComponent'
// // import Logo from "./assets/logo-img.png";
// // import Cards from "./Cards";
// // import "./Cards.css"
// // import Component1 from "./Component1";
// // import Component2 from "./Component2";
// // import SearchCards from './SearchCards';
// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import RoutePaths from "./RoutePaths";
// // import CardsRouting from "./CardsRouting";
// // import ImageUploadmethod1 from "./ImageUpload-method1";
// // import ImageUploadmethod2 from "./ImageUpload-method2";
// import UseContext from "./UseContext";
// // import Task from "./Task";
// // import SearchCards from "./SearchCards";
// // import FormData from "./FormData";
// // import Features from "./Features";
// // import ApexCharts from "./ApexCharts";
// import Dashboard from "./Dashboard";


// function App() {
//   return (
//     <>
//       {/* <FormData /> */}
//       {/* <SearchCards /> */}
//       {/* <CardsRouting /> */}

//       {/* <ImageUploadmethod1 /> */}
//       {/* <ImageUploadmethod2 /> */}
//       <UseContext />
//       {/* <Task /> */}
//       {/* <Features /> */}
//       {/* <ApexCharts /> */}
//       {/* <Dashboard /> */}

//     </>
//   );
// }

// export default App;



import React from "react";
import axios from "axios";
import ReactDOM from 'react-dom';


function App() {
  let baseURL = "http://localhost:7008";
  const fetchData = () => {
    axios.get(`${baseURL}/get-users`)
    .then((result) => console.log(result.data))
    .catch((error) => console.log(error));
  }
  return (
    <>
      <h1>Welcome to the App</h1>
      <button onClick={fetchData}>Fetch Data</button>
    </>
  );
}

export default App;
