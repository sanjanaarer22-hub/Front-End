import React from "react";
import Body from "./components/Body";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./components/Login"
import { useState } from "react";

const App = () => {
  const[state,setState]=useState(false);

  return (
    <div>
      <Navbar state={state}
      setState={setState}/>
     {state?<Login/>:
      <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"50px" ,marginTop:"100px",boxShadow:"70px"}}>
    <Body icename="Apsara Ice Creams"img="https://img.restaurantguru.com/w550/h367/r1b6-Apsara-Ice-Creams-ice-cream-2023-11-7.jpg"></Body>
    <Body icename="Baskin Robbins"img="https://b.zmtcdn.com/data/pictures/chains/4/51454/79e619a121e430e99e963cb7293ea7c1_featured_v2.jpg?output-format=webp"></Body>   
    <Body icename="Cream And Fudge"img="https://b.zmtcdn.com/data/pictures/chains/8/18280618/05e0d59b0b0dec5309de0133d2e389ea_featured_v2.jpg?output-format=webp"></Body>
    <Body icename="Thanco's natural"img="https://b.zmtcdn.com/data/pictures/chains/0/53810/8031a2c5904318efb947e013627cad24_featured_v2.jpg?output-format=webp"></Body>
    <Body icename="Amul icecream"img="https://b.zmtcdn.com/data/pictures/3/19697953/95e5d32fd8be756c0414f37e13cd9759_featured_v2.jpg?output-format=webp"></Body>
    <Body icename="Baskin Robbins"img="https://b.zmtcdn.com/data/pictures/1/19425861/39e11b159831c69a18571ab0e5d80011_featured_v2.jpg?output-format=webp"></Body>
    <Body icename="Chocolate Fudge"img="https://th.bing.com/th/id/OIP.gJhHr6lq_Vh5lkd7J-aCxQAAAA?w=330&h=184&c=7&r=0&o=7&cb=defcachec2&pid=1.7&rm=3"></Body>
    <Body icename="Tiramisu"img="https://th.bing.com/th/id/OIP.fs6H15CYydVmbsR000LoGQHaEv?w=301&h=193&c=7&r=0&o=7&cb=defcachec2&pid=1.7&rm=3"></Body>
    <Body icename="Almond Crunch"img="https://th.bing.com/th/id/OIP._R9lcGcd4dHyeSqLehFsFQHaE8?w=257&h=180&c=7&r=0&o=7&cb=defcachec2&pid=1.7&rm=3"></Body>
    <Body icename="Oreo Delight"img="https://static.vecteezy.com/system/resources/thumbnails/027/614/563/small_2x/view-of-delicious-ice-cream-free-photo.jpg"></Body>
    <Body icename="Black Currant"img="https://tse1.mm.bing.net/th/id/OIP.lyJ6_7Wv-ZMvecrvVrbeagHaE9?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3"></Body>
    <Body icename="Butterscotch"img="https://th.bing.com/th/id/OIP.Q4A7AyzmWjT3D5-LVbP87AHaHa?w=183&h=183&c=7&r=0&o=7&cb=defcachec2&pid=1.7&rm=3"></Body>



      </div>

     }



      <Footer />
    </div>
  );
};

export default App;
