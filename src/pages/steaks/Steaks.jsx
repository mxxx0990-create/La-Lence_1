import BookingWidget from "../../components/BookingWidget";
import { useNavigate } from "react-router-dom"
import "./Steaks.css"
import "./Fonts.css"

function Steaks() {

  const navigateR = useNavigate();

  const GoToBook = () => {
    navigateR("/book");
  };


  return (
    <>
      <div className="firstSteac">

        <section className="video-section">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="video-bg"
          >
            <source src="./Steac/Steac.mp4" type="video/mp4" />
          </video>

          <div className="overlay">
            <h2 className="section-title">THE STEAKS</h2>

          </div>
        </section>


      </div>

      <div className="secondSteac">
        <h4 className="SteacLove">STEAK LOVERS</h4>
        <p className="pforSteac">Florence is the home of the Bistecca.</p>
        <p className="pforSteac1">Le Lance di Fiesole wants to pay its due tribute, highlighting the steak and placing it at the center of the gastronomic experience.</p>

        <p className="pforSteac">Fall in love with the Steak and Fall in Love with it.</p>

      </div>

      <div className="treeSteac">


        <section className="media-section">

          <img src="./Steac/S_2.jpg" alt="00" className="media-bg" />

        </section>

      </div>

      <div className="section-tree-Steac">

        <div>
          <div className="DIVbtnSteac">
            <button onClick={GoToBook} className="btnSteac">BOOK A TABLE</button>

          </div>


          <h4 className="h4for-section-tree">
            ORIGINALLY IT WAS ...
          </h4>

          <p className="pfor-section-tree">
            History tells of an ancient tradition according to which it was customary to celebrate the feast of San Lorenzo in Florence.<br />

            People gathered in the streets drinking and enjoying the veal offered to the common people by the wealthiest Florentine families.<br />

            It was in the 1400s, therefore, that one of the symbolic dishes of the city of Florence originated:<br />

            the Florentine steak.
          </p>

          <p className="pfor-section-tree2">
            To quote the definition of the writer and gastronome Pellegrino Artusi:<br />

            <i> "The Florentine steak is a bone-in chop, one or one and a half fingers thick, cut from the loin of veal."</i><br />

            (At least 4 fingers today)
          </p>

        </div>

      </div>



      <div className="seven1">
        <img src="./Steac/S_3.jpg" alt="..." />
        <img src="./Steac/S_4.jpg" alt="..." />
        <img src="./Steac/S_5.jpg" alt="..." />
        <img src="./Steac/S_6.jpg" alt="..." />
      </div>





      <section className="steaks-section">
        <div className="steaks-wrapper">

          <div className="steak-card">
            <img src="./Steac/S_7.jpg" alt="Friesland Heifer" />
            <p className="steak-text">
              <strong className="title-card">FRIESLAND HEIFER.</strong> Native to the Friesland region,
              bordering the Netherlands and Germany. This breed is raised in a mixed
              system of stables and pasture, feeding primarily on sugar beets. The
              meat is very tender, sweet, and succulent. Recommended Wine Pairing:
              Sangiovese and Merlot grapes.
            </p>
          </div>

          <div className="steak-card">
            <img src="./Steac/S_8.jpg" alt="Chianina" />
            <p className="steak-text">
              <strong>CHIANINA.</strong> Originally from the Valdichiana, raised in
              Tuscany. It is one of Italy’s world-class excellences. Known for its
              tenderness, intense flavor, and leanness, it is an ideal choice for
              those seeking high-quality meat. Recommended Wine Pairing: 100%
              Sangiovese and Nebbiolo grapes.
            </p>
          </div>

          <div className="steak-card">
            <img src="./Steac/S_12.jpg" alt="Black Angus" />
            <p className="steak-text">
              <strong>BLACK ANGUS.</strong> Native to Scotland. The meat has a sweet,
              intense flavor due to its high iron and healthy fat content. The breed
              is fed almost exclusively on hay and grain, except for the months
              before slaughter, when it is fed a corn-only diet. Recommended Wine
              Pairing: Sangiovese and Nebbiolo grapes.
            </p>
          </div>

        </div>
      </section>

      <div className="secTwo">

        <BookingWidget />
      </div>

      <div className="sevenRR">
        <div className="gallery">
          <img src="./Steac/S_22.jpeg" alt="" />
          <img src="./Steac/S_20.jpeg" alt="" />
          <img src="./Steac/S_19.jpeg" alt="" />
        </div>

        <p className="pR5">REFINEMENT</p>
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

export default Steaks