import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './header.css'
import NavMenu from './NavMenu'
import SocileIcon from './SocileIcon'

export default function Header() {
    const [open, setOpen] = useState(false)

    return (
        <div class="header__wrapper">
            <div className="container header__continer">
                <Link to="/">
                    <h4 className="logo">
                        Foodieland<span>.</span>
                    </h4>
                </Link>
                <div className={`navber ${open ? "navber--open" : ""}`}>
                    <NavMenu />
                    <SocileIcon />
                    <div
                        className="xmark__icon"
                        onClick={() => setOpen(false)}>
                        <FontAwesomeIcon icon={faXmark} />
                    </div>
                </div>
                <ul className="socile__icon-mobile">
                    <li>
                        <SocileIcon />
                    </li>
                    <li
                        className="bar__icon"
                        onClick={() => setOpen(true)}>
                        <FontAwesomeIcon icon={faBars} />
                    </li>
                </ul>
            </div>
        </div>
    )
}
