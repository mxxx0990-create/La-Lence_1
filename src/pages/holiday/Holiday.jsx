
import { useState } from "react"
import "./Holiday.css"
import "./Fonts.css"


function Holiday() {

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





    return (
        <>
            <div className="titleH">
            </div>

            <div className="firstH">

                <div className="firstH3">


                    <div className="fistOnHo">
                        <h2 className="fiHoli">CHRISTMAS AT THE SPEARS</h2>
                        <p className="pppHol">Our panoramic room is the perfect place to spend December 25th<br />
                            with your loved ones: a warm atmosphere, attention to detail,<br />
                            and the genuine hospitality that distinguishes our home.<br />
                            The fixed menu – €60 per person – offers a menu specially designed<br />
                            for Christmas Day: a balanced selection of dishes that blend tradition<br />
                            and modernity, seasonal preparations and familiar flavors elegantly<br />
                            interpreted. A complete lunch, designed to be enjoyable, harmonious,<br />
                            and suitable for all guests.</p>
                        <p className="sleshHol">Christmas, how it should be celebrated.<br />
                            At the Lance of Fiesole.
                        </p>

                    </div>

                    <div>
                        <img src="./Holiday/Cris.png" alt="000" className="imHOL2" />
                    </div>





                </div>


            </div>

            <div className="divforbook">

                <div className="divforInpHoll3">



                    <div>
                        <div>
                            <h4 className="bookHol3">BOOK</h4>

                        </div>




                        <p className="NforInp3">Name Surname</p>
                        <input type="text"
                            className="inputHol3"
                            value={getinfo.name}
                            onChange={(e) => {
                                setGetinfo(prev => ({
                                    ...prev,
                                    name: e.target.value
                                }))
                            }}
                            required
                        />

                        <p className="NforInp3">Email</p>
                        <input type="email"
                            className="inputHol3"
                            value={getinfo.email}
                            onChange={(e) => {
                                setGetinfo(prev => ({
                                    ...prev,
                                    email: e.target.value
                                }))
                            }}
                            required
                        />

                        <p className="NforInp3">Telephone</p>
                        <input type="tel"
                            className="inputHol3"
                            value={getinfo.tel}
                            onChange={(e) => {
                                setGetinfo(prev => ({
                                    ...prev,
                                    tel: e.target.value
                                }))
                            }}
                            required
                        />

                        <p className="NforInp3">Message</p>
                        <input type="text"
                            className="inputMesHol3"
                            value={getinfo.massege}
                            onChange={(e) => {
                                setGetinfo(prev => ({
                                    ...prev,
                                    massege: e.target.value
                                }))
                            }}
                        />


                        <div className="divbtnHol3">
                            <button onClick={setInput} className="btnHol3">Send</button>
                        </div>
                    </div>








                </div>

            </div>



            <div className="forallDiv">

                <div className="forallDiv2">

                    <h2 className="fiHolid"><span className="NW">N</span>EW <span className="NW">Y</span>EAR'S <span className="NW">E</span>VEAT THE <span className="NW">L</span>ANCES </h2>
                    <div className="forNew">
                        <p>NEW YEAR'S EVE AT LE LANCE</p>
                        <p>The last magic of the year, to be experienced your way.</p>
                        <div className="bordNW"></div>
                    </div>

                    <div className="forNew">
                        <p>THE DINNER MENU</p>

                    </div>

                    <div className="forNew">
                        <p>STARTERS </p>
                        <p> Parmesan basket filled with cotechino on a lentil cream and</p>
                        <p>walnut crumble. </p>
                        <p>Jerusalem artichoke flan with Parmesan fondue and </p>
                        <p> toasted hazelnuts.</p>

                    </div>

                    <div className="forNew">
                        <p> FIRST COURSES</p>
                        <p> Tortellacci filled with ricotta and artichokes sautéed in</p>
                        <p>butter and lemon zest. </p>
                        <p> Risotto creamed with chestnut honey and brie, with truffle</p>
                        <p>shavings and chestnut crumble. </p>

                    </div>

                    <div className="forNew">
                        <p>SECOND COURSES </p>
                        <p>Honey-glazed pork shank on onion and apple cream, </p>
                        <p> accompanied by buttered vegetables.</p>
                    </div>

                    <div className="forNew2">
                        <p> DESSERT</p>
                        <p> Panna cotta with salted orange caramel and hazelnut</p>
                        <p> crumble.</p>
                        <p> Water, wine, coffee, and liqueur. A panoramic midnight</p>
                        <p> toast.</p>
                        <div className="bordNW"></div>

                    </div>

                    <div className="forNew3">
                        <p> PANORAMIC ROOM – Dinner & Live Music</p>
                        <p>A refined experience with a breathtaking view. Dinner served </p>
                        <p> accompanied by a live musical duo who will guide you until</p>
                        <p> midnight.</p>
                        <p> Panoramic toast included. €130 per person.</p>
                        <div className="bordNW"></div>

                    </div>

                    <div className="forNew4">
                        <p>FIREPLACE ROOM – Elegant Dinner & DJ Set </p>
                        <p> A warm, convivial atmosphere with attention to detail.</p>
                        <p>Music selected by a DJ will accompany dinner until the </p>
                        <p>countdown. </p>
                        <p> Toast included. €120 per person.</p>
                        <div className="bordNW"></div>
                        <p>INCLUDED IN ALL PROPOSALS</p>
                    </div>

                    <div className="forNew5">
                        <p> Access to the Club Disco after midnight</p>
                        <p>Midnight Cheers </p>
                    </div>

                </div>


                <div>

                    <img src="./Holiday/NEW3.jpg" alt="000" className="imHOL" />








                    <div className="divforInpHoll2">



                        <div>
                            <div>
                                <h4 className="bookHol2">BOOK</h4>

                            </div>




                            <p className="NforInp">Name Surname</p>
                            <input type="text"
                                className="inputHol"
                                value={getinfo.name}
                                onChange={(e) => {
                                    setGetinfo(prev => ({
                                        ...prev,
                                        name: e.target.value
                                    }))
                                }}
                                required
                            />

                            <p className="NforInp">Email</p>
                            <input type="email"
                                className="inputHol"
                                value={getinfo.email}
                                onChange={(e) => {
                                    setGetinfo(prev => ({
                                        ...prev,
                                        email: e.target.value
                                    }))
                                }}
                                required
                            />

                            <p className="NforInp">Telephone</p>
                            <input type="tel"
                                className="inputHol"
                                value={getinfo.tel}
                                onChange={(e) => {
                                    setGetinfo(prev => ({
                                        ...prev,
                                        tel: e.target.value
                                    }))
                                }}
                                required
                            />

                            <p className="NforInp">Message</p>
                            <input type="text"
                                className="inputMesHol"
                                value={getinfo.massege}
                                onChange={(e) => {
                                    setGetinfo(prev => ({
                                        ...prev,
                                        massege: e.target.value
                                    }))
                                }}
                            />


                            <div className="divbtnHol2">
                                <button onClick={setInput} className="btnHol2">Send</button>
                            </div>
                        </div>








                    </div>

                </div>





            </div>




        </>
    )
}

export default Holiday