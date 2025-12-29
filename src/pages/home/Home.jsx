import BookingWidget from "../../components/BookingWidget";
import { useNavigate } from "react-router-dom"
import "./Home.css"
import "./Fonts.css"

function Home() {


  const navigate = useNavigate();

  const GoTo = () => {
    navigate("/holiday");
  };

  const navigate1 = useNavigate();

  const GoToPriv = () => {
    navigate1("/private");
  };

  const navigate2 = useNavigate();

  const GoToRes = () => {
    navigate2("/restaurant");
  };

  const navigate3 = useNavigate();

  const GoToSta = () => {
    navigate3("/steaks");
  };

  const navigate4 = useNavigate();

  const GoToGru = () => {
    navigate4("/groups");
  };

  const navigate5 = useNavigate();

  const GoToBook = () => {
    navigate5("/book");
  };







  return (
    <>

      <div className='firstPic'>
        <img src="./H1.jpg" alt="..." className="onePic" />

        <div className="text-3d-container">
         

          <h1 className="bbh-bartle-regular">THE <span className="LANCES">LELANCE</span> OF FIESOLE </h1>
          


        </div>

      </div>

      <div className="second-Home">
        <div className="text-block1">
          <h2 className="six-caps-regular">A VIEW THAT OVERLOOKS FLORENCE</h2>
          <p className="pp-Home">The place of the heart, where everyone has left a memory there.</p>
          <p className="pp-Home">Along the road that leads to Fiesole, Le Lance is reborn.</p>
          <p className="pp-Home">A refuge nestled in the hills overlooking the city, a hideaway amidst the sounds of nature and good food.</p>

        </div>

      </div>

      <div className="three-Home">
        <div className="red">
          <p className="ppp-Home">Spend the Holidays with Us,</p>
          <p className="ppp-Home">Discover Our Christmas</p>
          <p className="ppp-Home">and New Year's Menus</p>
          <button onClick={GoTo} className="btn"> <span className="Holiday Special">Holiday Special</span>Holiday Special</button>
        </div>


      </div>

      <div className="fourH">

        <img src="./H13.jpeg" alt="..." className="twoPic" />

      </div>

      <div className="five">
        <img src="./H3.jpg" alt="..." className="threePic" />
      </div>




      <div className="six">

        <div className="sixOne">

          <h3 className="food">THE POETRY OF FOOD</h3>

          <p className="Modern">

            Modern interior and exterior spaces, lighting, and a play of color<br />
            pleasantly accompany lunches and dinners, in spacious rooms<br />
            and gardens, ideal for large numbers of guests.<br />
            The panoramic terrace offers a splendid view, with the city of<br />
            Florence stretching away at the foot of the hills and the sun<br />
            setting behind the ancient bell towers.<br />
            The menu, of Mediterranean extraction, with Tuscan influences,<br />
            reaches peaks of excellence.<br />
            Selection of fine wines and sparkling wines.

          </p>

        </div>

        <div className="sixTwo">

          <img src="./H4.jpg" alt="..." className="fourPic" />

        </div>


      </div>





      <div className="seven">
        <img src="./H5.jpg" alt="..." />
        <img src="./H6.jpg" alt="..." />
        <img src="./H7.jpg" alt="..." />
        <img src="./H8.jpg" alt="..." />
      </div>



      <div className="eight">

        <BookingWidget />
      </div>






      <div className="nine">
        <h3 className="sixTwo">APERITIF & PRIVATE</h3>

        <div className="text-block">
          <p className="pppRR">In the enchanting hills surrounding Florence, Le Lance di Fiesole has been reborn as a beacon of taste and romance. This panoramic restaurant, once a voice</p>
          <p className="pppRR">of Tuscan culinary tradition, now shines once again, offering its guests an unparalleled food and wine experience. With a choice of indoor and outdoor seating,</p>
          <p className="pppRR">everyone can find their perfect spot to enjoy the breathtaking view that only the Florentine hills can offer. Every dish served at Le Lance di Fiesole exudes the</p>
          <p className="pppRR">elegance and warmth of a unique setting, making dinner an unforgettable experience suspended between the stars and soft lights of the city of art.</p>
          <p className="pppRR">In the depths of the underground you can find the right relaxation accompanied by an aperitif tasting of Tuscan delicacies</p>
          <p className="pppRR">Delighting yourself with refined cocktails among sofas and music, even live, to spend an evening different from the usual.</p>
        </div>


        <button onClick={GoToPriv} className="btn2"><span className="priv">PRIVATE</span></button>
      </div>








      <div className="ten">

        <div>
          <img src="./H9.jpg" alt="..." className="tenOne" />

        </div>

        <div>
          <img src="./H10.jpg" alt="..." className="tenTwo" />

        </div>

        <div>
          <img src="./H11.jpg" alt="..." className="tenTree" />

        </div>

      </div>


      <div className="eleven">

      </div>

      <div className="tvelw">
        <h3 className="tradition ">TRADITION AND INNOVATION</h3>
        <div className="text-block2">
          <p className="sekLonTex"><span className="sleshH">//////////////////////</span> <span>Attention to detail and a passion for authentic flavors are reflected in every dish on the menu at Le Lance di Fiesole.</span> </p>
          <p className="sekLonTex">The cuisine draws directly from the richness of local ingredients, offering modern interpretations of traditional Tuscan dishes. The culinary experience is</p>
          <p className="sekLonTex"><span className="sleshH">//</span> <span className="sekLonTex">further enhanced by a selection of fine wines, carefully chosen to complement and enhance every flavor.</span></p>
          <p className="sekLonTex">This restaurant is more than just a place to eat, but a food and wine journey that celebrates the beauty and flavors of Tuscany, making every visit a precious</p>
          <p className="sekLonTex">and unforgettable memory.</p>
        </div>
      </div>

      <div className="treeten">

        <button onClick={GoToRes} className="btn3"> RESTAURANT</button>
        <button onClick={GoToSta} className="btn3">BRACERY</button>
        <button onClick={GoToGru} className="btn3">GROUPS</button>
      </div>

      <div className="fourteen">

        <h3 className="bookAtable">BOOK A TABLE</h3>

        <img src="./H_99.jpeg" alt="..." className="fourteenOne" />


        <div>
          <button onClick={GoToBook} className="fourteenTwo">CALL TO BOOK</button>


        </div>

      </div>




    </>
  )
}

export default Home