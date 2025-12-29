import "./Footer.css"

function Footer() {

    return (
        <>
            {/* <div className="FootOne">

            <div className="FootTwo">

                <h4 className="one">ADDRESS</h4>
                <p>____________</p>
                <p className="two">Dushanbe district, near Dushanbe-Mall</p>
                <p className="two">MG</p>


            </div>
            
            <div className="FootTree">

                <h4 className="one">CONTACTS</h4>
                <p>_____________</p>

                <p className="two">+992 919012345</p>
                <p className="two">mxxx0990@gmail.com</p>

                
            </div>
            
            <div className="FootFour">

                <h4 className="one">RESTAURANT OPENING HOURS</h4>
                <p>_____________</p>
                <div className="Mon">
                     <p className="two">Monday <span className="tree">____________</span> Closed</p>
                      <p className="two">Tue - Sun <span className="tree">________</span> 8:00 - 23:00</p>

                      



                </div>
                

                

                
            </div>
            



          </div> */}


            <footer className="footer">
                <div className="footer-container">

                    <div className="footer-top">
                        <div className="footer-col">
                            <h4>ADDRESS</h4>
                            <p>Dushanbe district, near Dushanbe-Mall (FI)</p>
                        </div>

                        <div className="footer-col">
                            <h4>CONTACTS</h4>
                            <p>+992 919 01 23 45</p>
                            <p>mxxx0990@gmail.com</p>
                        </div>

                        <div className="footer-col">
                            <h4>RESTAURANT OPENING HOURS</h4>
                            <div className="hours">
                                <span>Monday</span><span>Closed</span>
                                <span>Tue - Thu</span><span>19:00 - 23:00</span>
                                <span>Fri - Sun</span><span>12:00 - 15:00</span>
                                <span></span><span>19:00 - 23:00</span>
                            </div>
                        </div>
                    </div>

                    <div className="footer-divider"></div>

                    <div className="footer-bottom">
                        <div className="socials">
                            <span>f</span>
                            <span>◎</span>
                        </div>
                        <p className="piva">P.IVA 07335170481</p>
                    </div>

                </div>
            </footer>

        </>
    )
}

export default Footer