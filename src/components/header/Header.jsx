import { Link, NavLink } from "react-router-dom"
import { useContext, useEffect, useState } from "react"
import "./Header.css"

function Header() {

    const [headerColor, setHeaderColor] = useState(false)


    const handleScroll = () => {
        console.log("header", document.documentElement.scrollTop);
        if (document.documentElement.scrollTop >= 800) {
            setHeaderColor(true)
        } else {
            setHeaderColor(false)
        }

    }

    useEffect(() => {
        window.addEventListener("scroll", handleScroll)
    }, [])

    return (
        <div className="divHed">

            <header className={headerColor ? "headerActive" : "header"}>
                <div className="log">

                    <img src="./logo.png" alt=".." className="logo" />
                </div>
                <NavLink className={(({ isActive }) => isActive ? "active" : "link")} to={"/"}>HOME</NavLink> 
                <NavLink className={(({ isActive }) => isActive ? "active" : "link")} to={"/restaurant"}>THE RESTAURANT</NavLink>
                <NavLink className={(({ isActive }) => isActive ? "active" : "link")} to={"/holiday"}>HOLIDAY</NavLink>
                <NavLink className={(({ isActive }) => isActive ? "active" : "link")} to={"/steaks"}>THE STEAKS</NavLink>
                {/* <NavLink className={(({ isActive }) => isActive ? "active" : "link")} to={"/groups"}>GROUPS</NavLink> */}
                <NavLink className={(({ isActive }) => isActive ? "active" : "link")} to={"/private"}>PRIVATE</NavLink>
                {/* <NavLink className={(({ isActive }) => isActive ? "active" : "link")} to={"/contacts"}>CONTACTS</NavLink> */}
                <NavLink className={(({ isActive }) => isActive ? "active" : "link")} to={"/book"}>BOOK HERE</NavLink>


            </header>
        </div>







    )

}

export default Header