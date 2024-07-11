import React from "react";
import Footer from "./component/footer";
import Header from "./component/header";
import Card from "./component/card";
import Bastola from "./assets/img1.avif";
function App() {
  let b = "Shishir";
  let c = "https://images.unsplash.com/photo-1718889874468-3a56b84bb2e7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHwzfHx8ZW58MHx8fHx8";
  return (
   <React.Fragment>
   <Header />
    <Card img={Bastola} title="today is day 27" desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod fuga laborum architecto modi obcaecati. Aperiam aliquam ea necessitatibus molestiae voluptatibus eum dolores repellat fugiat, facere qui vel inventore accusamus rem!
    "/>
    <Card img={Bastola} title="today is day 28" desc="Today is day 28"/>

  
    <Footer />
   </React.Fragment>
  );
}

export default App;
