import { useNavigate } from "react-router-dom"
import { useState } from "react"
import "./Private.css"
import "./Fonts.css"


function Private() {



   const [getinfo, setGetinfo] = useState({
      name: "",
      email: "",
      tel: "",
      massege: ""
   });

   const setInput = () => {
      localStorage.setItem("getinfo", JSON.stringify(getinfo))
      setGetinfo({
         name: "",
         email: "",
         tel: "",
         massege: ""
      });
   }



   const navigateR = useNavigate();

   const GoToBook = () => {
      navigateR("/book");
   };



   return (




      <>

         <div className="first-sektion-Priv">
            <img src="./Private/P_1.jpg" alt="00" className="Pic-Private" />

            <div className="text-3d-container">

               <h1 className="bbh-bartle-regularPriv">PRIVATE </h1>


            </div>

         </div>

         <div className="second-sektion-Priv">
            <h3 className="six-caps-regular-Private">
               PRIVEE - SECRET CLIB EXPERIENCE
            </h3>
            <p className="pp-Private">Beneath the restaurant lies a hidden place few know about. A mysterious underground space where the night</p>
            <p className="pp-Private">comes alive among dimly lit sofas, signature cocktails, and an atmosphere vibrating with music and seduction.</p>
            <p className="pp-Private">Welcome to Privée de Le Lance in Fiesole, a private retreat for those who love discreet elegance, authentic</p>
            <p className="pp-Private1">experiences, and the joy of discovery.</p>
            <p className="pp-Private1">Aperitif - Dinner Show - Exclusive Cocktails - Live Music and DJ</p>
            <p className="pp-Private">The entire room can be reserved exclusively for private events: parties, birthdays, graduations, stag or hen </p>
            <p className="pp-Private1"> parties, or any occasion worthy of being enjoyed among friends or others.</p>
            <p className="pp-Private2">Every Friday. </p>
            <p className="pp-Private"> Get off. Discover. Live.</p>
         </div>


         <div className="tree-sektion-Priv">
            <div className="Tree-Pic-Private"></div>

         </div>

         <div className="Four-sektion-Priv">

            <button onClick={GoToBook} className="btnPrivate">BOOK A TABLE</button>

         </div>



         <div className="seven10">
            <img src="./Private/P_2.jpg" alt="..." />
            <img src="./Private/P_10.jpeg" alt="..." />
            <img src="./Private/P_11.jpeg" alt="..." />
            <img src="./Private/P_13.jpeg" alt="..." />
         </div>




         <div className="sixR">

            <div className="sixOne">
               <h3 className="sixTwo">Aperitivo Dinner Show cocktails esclusivi Music</h3>
               <p className="pppRR">A hidden entrance, a door, some stairs… </p>
               <p className="pppRR">Soft lighting, velvet, signature drinks, and glances that meet over an intriguing aperitif, an exclusive Dinner Show, and music that envelops every breath. This</p>
               <p className="pppRR">isn't a club. It's an experience. It's PRIVÉE – The Secret Club Experience.</p>
               <p className="pppRR">Where you can let go, where elegance meets transgression and every detail is designed to make you experience the most intense night ever.</p>

            </div>





         </div>

         <div className="divforbook">

            <div className="divforInpPriv">



               <div>
                  <div>
                     <h4 className="bookPriv">BOOK</h4>

                  </div>


                  <div className="Priv5">



                     <div className="foralldivPriv">
                        <p className="NforInpPriv">Name Surname</p>
                        <input type="text"
                           className="inputPriv"
                           value={getinfo.name}
                           onChange={(e) => {
                              setGetinfo(prev => ({
                                 ...prev,
                                 name: e.target.value
                              }))
                           }}
                           required
                        />

                        <p className="NforInpPriv">Email</p>
                        <input type="email"
                           className="inputPriv"
                           value={getinfo.email}
                           onChange={(e) => {
                              setGetinfo(prev => ({
                                 ...prev,
                                 email: e.target.value
                              }))
                           }}
                           required
                        />

                        <p className="NforInpPriv">Telephone</p>
                        <input type="tel"
                           className="inputPriv"
                           value={getinfo.tel}
                           onChange={(e) => {
                              setGetinfo(prev => ({
                                 ...prev,
                                 tel: e.target.value
                              }))
                           }}
                           required
                        />


                     </div>


                     <div className="foralldivPriv2">


                        <p className="NforInpPriv">Message</p>
                        <input type="text"
                           className="inputMesPriv"
                           value={getinfo.massege}
                           onChange={(e) => {
                              setGetinfo(prev => ({
                                 ...prev,
                                 massege: e.target.value
                              }))
                           }}
                        />

                        <div className="divbtnHol3">
                           <button onClick={setInput} className="btnPriv22">Send</button>
                        </div>

                     </div>

                  </div>
               </div>
            </div>

         </div>


         <div className="sevenRRPriv">
            <img src="./Private/P_15.jpeg" alt="..." className="imgRPriv" />
            <img src="./Private/P_16.jpeg" alt="..." className="imgRRimgRRPriv" />
            <img src="./Private/P_7.jpg" alt="..." className="imgRRRPriv" />


         </div>


         <div className="foorseven">


            <div className="fourteen">
               <h3 className="bookAtable">
                  Aperitif & Private Florence</h3>

               <img src=".//Private/P_55.jpeg" alt="..." className="fourteenOne" />


               <div>
                  <button onClick={GoToBook} className="fourteenTwo">CALL TO BOOK</button>


               </div>

            </div>
         </div>




      </>
   )
}

export default Private