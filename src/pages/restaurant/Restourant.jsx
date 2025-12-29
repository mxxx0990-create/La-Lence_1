import BookingWidget from "../../components/BookingWidget";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import "./Restourant.css"
import "./Fonts.css"

function Restaurant() {



  function addToCart(dish) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingDish = cart.find(item => item.id === dish.id);

    if (existingDish) {
      existingDish.quantity += 1;
    } else {
      cart.push({ ...dish, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
  }








  const navigateR = useNavigate();

  const GoToBook = () => {
    navigateR("/book");
  };




  const images = [
    "./Restaurant/R1_1.jpg",
    "./Restaurant/R1_2.jpg",
    "./Restaurant/R1_3.jpg"
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>

      <div className="first">
        <div
          className="bg"
          style={{ backgroundImage: `url(${images[current]})` }}>


        </div>




        <div className="text-3d-container">
          <h1 className="bbh-bartle-regular-Restourant">RESTAURANT</h1>
        </div>
      </div>




      <div className="second-Restaurant">
        <div className="text-block-Restaurant">

          <h3 className="six-caps-regular">
            PERSPECTIVE CHANCES THE POINT OF VIEW
          </h3>
          <p className="pp-Restourant">The panoramic restaurant Le Lance in Fiesole is an ode to local gastronomy, where love for the land is expressed in every dish. With a menu that</p>
          <p className="pp-Restourant">changes with the seasons, our dishes reflect the hues and richness of our region's landscapes. Let yourself be seduced by the unique atmosphere</p>
          <p className="pp-Restourant">that only a restaurant in Fiesole can offer, where the view stretches across the hills and nature shapes the taste. Come and discover authentic</p>
          <p className="pp-Restourant">flavors, in a place where culinary tradition meets innovation, and every bite tells the story of Fiesole.</p>
        </div>

      </div>

      <div className="secTwo">

        <BookingWidget />
      </div>

      <div className="Tree">
        <h3 className="six-caps-regularr">A PLACE OF PASSACES, BUT WHERE TO LINCER</h3>
        <p className="ppp"><span className="slesh">/////</span>Where the hills gently embrace both Florence and Fiesole, stands "Le Lance," a panoramic restaurant offering a unique experience. Situated in a prime</p>
        <p className="ppp"><span className="slesh">////</span>location, it is a crossroads of history and culture, where people from all corners of the globe meet to share a moment of relaxation or the beginning of an</p>
        <p className="ppp">adventure. At "Le Lance," you can savor culinary excellence in a dreamlike setting, with views sweeping across the rolling Tuscan hills. Visitors can immerse</p>
        <p className="ppp">themselves in a captivating culinary atmosphere, turning a simple meal at the restaurant in Fiesole into a lasting memory. The enchanting hills surrounding</p>
        <p className="ppp">the restaurant add to the magic of the experience, making "Le Lance" the ideal place to connect, share precious moments, and savor life from a privileged</p>
        <p className="ppp">perspective.</p>
      </div>


      <div className="for_Menue">
        <h3 className="Menu">MENU</h3>

      </div>
      <div className="four">
        <div className="fourOne">
          <h2 className="ANTIPASTI">ANTIPASTI </h2>
          <div className="bor"></div>
          <div className="forCar4">


            <div className="car4">
              <p className="p4">Le Lance Cutting Board</p>
              <p className="p4">Tuscan ham, Tuscan salami, sbriciolona, mortadella,</p>
              <p className="p4">coccoli, stracciatella, cave-aged pecorino cheese,</p>
              <p className="p4">pear jam, tomato bruschetta</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*1, 7,10</p>
              <p className="p5">30€</p>
              <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Le Lance Cutting Board",
                    price: 30,
                    category: "ANTIPASTI"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car4">
              <p className="p4">Mixed Crostini</p>
              <p className="p4">Bruschetta with bacon and black cabbage, cream of,</p>
              <p className="p4">porcini mushrooms and taleggio cheese, livers</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*1, 7</p>
              <p className="p5">12€</p>
               <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Mixed Crostini",
                    price: 12,
                    category: "ANTIPASTI"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car4">
              <p className="p4">Leek Flan</p>
              <p className="p4">With Taleggio fondue, toasted walnuts and a layer of</p>
              <p className="p4">crunchy bread</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*1, 7, 8</p>
              <p className="p5">10€</p>
               <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Leek Flan<",
                    price: 10,
                    category: "ANTIPASTI"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car4">
              <p className="p4">Lampredotto Meatballs</p>
              <p className="p4">On cream of black cabbage and potatoes</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*3, 9</p>
              <p className="p5">12€</p>
              <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Lampredotto Meatballs",
                    price: 12,
                    category: "ANTIPASTI"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car4">
              <p className="p4">Stewed Octopus</p>
              <p className="p4">On a bed of polenta and crispy garlic bread</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*1, 4, 9</p>
              <p className="p5">18€</p>
                 <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Stewed Octopus<",
                    price: 18,
                    category: "ANTIPASTI"
                  })
                }
              >
                ORDER
              </button>
            </div>
          </div>
        </div>
      </div>






      <div className="four2">
        <div className="fourOne1">
          <h2 className="ANTIPASTI">RAW SEEDS </h2>
          <div className="bor"></div>
          <div className="forCar4">
            <div className="car4">
              <p className="p4">Bis di Tartare</p>
              <p className="p4">Caramelized onion and stracciatella, dried tomatoes</p>
              <p className="p4">and pecorino cheese</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*7</p>
              <p className="p5">14€</p>
                  <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Bis di Tartare",
                    price: 14,
                    category: "RAW SEEDS"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car4">
              <p className="p4">Beef Carpaccio</p>
              <p className="p4">Marinated with lime citronette, with salad and</p>
              <p className="p4">Pecorino flakes</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*7</p>
              <p className="p5">18€</p>
                <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Beef Carpaccio",
                    price: 18,
                    category: "RAW SEEDS"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car4">
              <p className="p4">Beef tartare with a crunchy bread crust</p>
              <p className="p4">Emulsified tomato, old mustard, chives and</p>
              <p className="p4">dehydrated egg yolkd</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*1, 3. 4. 11</p>
              <p className="p5">22€</p>
                 <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Beef tartare with a crunchy bread crust",
                    price: 22,
                    category: "RAW SEEDS"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car4">
              <p className="p4">Tuna tartare with lime mayonnaise and a crusty bread</p>
              <p className="p4">crust</p>
              <p className="p4">Avocado, orange and sesame seeds</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*1, 7, 8</p>
              <p className="p5">24€</p>

                   <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Tuna tartare with lime mayonnaise and a crusty bread",
                    price: 24,
                    category: "RAW SEEDS"
                  })
                }
              >
                ORDER
              </button>
            </div>
          </div>
        </div>
      </div>




      <div className="four3">
        <div className="fourOne2">
          <h2 className="ANTIPASTI">FIRST COURSES </h2>
          <div className="bor"></div>
          <div className="forCar4">

            <div className="car5">
              <p className="p4">Pici with ancient ragù and fried sage</p>
              <p><span className="slesh">/////</span></p>
              <p><span className="slesh">/////</span></p>
              <p className="p4">*1, 3, 9, 12</p>
              <p className="p5">16€</p>

                  <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Pici with ancient ragù and fried sage",
                    price: 16,
                    category: "FIRST COURSES"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car5">
              <p className="p4">Tagliatelle with wild boar ragù</p>
              <p className="p4">*1., 9, 12</p>
              <p className="p5">18€</p>
                  <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Tagliatelle with wild boar ragù",
                    price: 18,
                    category: "FIRST COURSES"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car5">
              <p className="p4">Risotto with cream of black cabbage and lampredotto</p>
              <p className="p4">*1, 9</p>
              <p className="p5">22€</p>
                  <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Risotto with cream of black cabbage and lampredotto",
                    price: 22,
                    category: "FIRST COURSES"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car5">
              <p className="p4">Homemade yellow squash gnocchi with gorgonzola</p>
              <p className="p4">and walnuts</p>
              <p className="p4">*1, 3, 7, 8</p>
              <p className="p5">24€</p>
                  <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Homemade yellow squash gnocchi with gorgonzola",
                    price: 24,
                    category: "FIRST COURSES"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car5">
              <p className="p4">Vegetarian lasagna with black cabbage, leeks, and</p>
              <p className="p4">almonds</p>
              <p className="p4">*1, 3, 7, 3</p>
              <p className="p5">14€</p>
                   <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Vegetarian lasagna with black cabbage, leeks, and almonds",
                    price: 14,
                    category: "FIRST COURSES"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car5">
              <p className="p4">Spaghetti carbonara</p>
              <p className="p4">*1, 3, 9</p>
              <p className="p5">18€</p>
                    <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Spaghetti carbonara",
                    price: 18,
                    category: "FIRST COURSES"
                  })
                }
              >
                ORDER
              </button>
            </div>
          </div>
        </div>
      </div>



      <div className="four2">
        <div className="fourOne3">
          <h2 className="ANTIPASTI">SIDE DISHES</h2>
          <div className="bor"></div>
          <div className="forCar4">

            <div className="car6">
              <p className="p4">Baked vegetablese</p>
              <p className="p5">6€</p>

                     <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Baked vegetablese",
                    price: 16,
                    category: "SIDE DISHES"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car6">
              <p className="p4">Roast potatoes</p>
              <p className="p5">6€</p>
                         <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Roast potatoes",
                    price: 6,
                    category: "SIDE DISHES"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car6">
              <p className="p4">Mixed salad</p>
              <p className="p5">5€</p>
                           <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Mixed salad",
                    price: 5,
                    category: "SIDE DISHES"
                  })
                }
              >
                ORDER
              </button>
            </div>

            <div className="car6">
              <p className="p4">Sautéed spinach</p>
              <p className="p5">6€</p>
                        <button
                className="order-btn"
                onClick={() =>
                  addToCart({
                    id: 1,
                    title: "Sautéed spinach",
                    price: 6,
                    category: "SIDE DISHES"
                  })
                }
              >
                ORDER
              </button>
            </div>
          </div>
        </div>
      </div>




      <div className="fiveR">
        <img src="./Restaurant/R2.jpg" alt="..." />
        <img src="./Restaurant/R3.jpg" alt="..." />
        <img src="./Restaurant/R4.jpg" alt="..." />
        <img src="./Restaurant/R5.jpg" alt="..." />
        <img src="./Restaurant/R6.jpg" alt="..." />
        <img src="./Restaurant/R7.jpg" alt="..." />
        <img src="./Restaurant/R8.jpg" alt="..." />
        <img src="./Restaurant/R9.jpg" alt="..." />
      </div>


      <div className="sixR">

        <button onClick={GoToBook} className="btnR">BOOK A TABLE</button>

        <h3 className="sixTwoRes">LET NATURE INDULGE YOU</h3>
        <div className="text-block">
          <p className="pppRRes">Suspended between the hills of an ancient Tuscan village and the infinite sky, the panoramic restaurant "Le Lance di Fiesole" offers much more than a simple</p>
          <p className="pppRRes"><span className="slesh">////</span>culinary experience. Here, every meal transforms into a wonderful encounter, where you can choose to engage in lively conversation with your neighbor or</p>
          <p className="pppRRes">immerse yourself in meditative silence, letting your gaze wander across the expanses of greenery. At this restaurant in Fiesole, wine lovers will find verses of</p>
          <p className="pppRRes">poetry in the aromatic notes of every glass, while the sinuous music blends with dishes that tell the story of the land. Every bite is a tribute to beauty, every</p>
          <p className="pppRRes">note an invitation to let go, every view a living canvas. At "Le Lance," you experience a perfect balance between the art of commitment and the art of leaving</p>
          <p className="pppRRes">space, between the solid earth of the hills and the fluid dance of the clouds.</p>
        </div>

      </div>


      <div className="sevenRR">
        <img src="./Restaurant/R10.jpeg" alt="..." className="imgR" />
        <img src="./Restaurant/R11.jpeg" alt="..." className="imgRR" />
        <img src="./Restaurant/R12.jpg" alt="..." className="imgRRR" />
        <p className="pR">REFINEMENT</p>

      </div>


      <div className="foorseven">


        <div className="fourteen">

          <h3 className="bookAtable">BOOK A TABLE</h3>

          <img src="./H_99.jpeg" alt="..." className="fourteenOne" />

          <div>
            <button onClick={GoToBook} className="fourteenTwo">CALL TO BOOK</button>
          </div>

        </div>
      </div>




    </>
  )
}

export default Restaurant