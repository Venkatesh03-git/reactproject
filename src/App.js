import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar.js';
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Home from './Components/Home.js';
import AboutUs from './Components/AboutUs.js';
import Services from './Components/Services.js';
import Contactus from './Components/Contactus.js';
import Products from './Components/Products.js';
import Electronics from './Components/Electronics.js';
import Mobiles from './Components/Mobiles.js';
import Users from './Components/User.js';
import KnowMore from './Components/KnowMore.js';
import Error from './Components/Error.js';
import Student from './Components/Studentform.js';
import Boot from './Components/Boot.js';
// import Studentform from './Components/Studentform.js';

function App() {
  return (
   <>
   {/* <BrowserRouter> */}
      {/* <Navbar/> */}
      {/* <Routes> */}
        {/* <Route path="/home" element={<Home/>}/>
        <Route path="/aboutus" element={<AboutUs/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/contactus" element={<Contactus/>}/>
        <Route path="/Products" element={<Products/>}> */}
        {/* <Route index element = {<Mobiles/>}/> */}
        {/* <Route path="Electronics" element={<Electronics/>}/>
        <Route path="Mobiles" element={<Mobiles/>}/> */}
        {/* <Route/> */}
        {/* </Route> */}
        {/* <Route path="/Users" element={<Users/>}/>
        <Route path="/more/:id" element={<KnowMore/>}/>
        <Route path="/*" element={<Error/>}/> */}
      {/* </Routes> */}
   {/* </BrowserRouter> */}
   {/* <Studentform/> */}
   <Boot/>
   </>
  );
}

export default App;
