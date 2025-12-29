import { NavLink } from 'react-router-dom'


const menuList = [
    { title: "Home", path: "/" },
    { title: "Recipes", path: "/resipes" },
    { title: "Blog", path: "/blog" },
    { title: "Contact", path: "/contact" },
    { title: "About us", path: "/about" },
]

export default function NavMenu() {

    return (
        <ul className="navber__list">
            {
                menuList.map(menu => (
                    <li key={menu.title}>
                        <NavLink className={`nav__link ${({ isActive }) => (isActive ? "active" : "")}`} to={menu.path}>
                            {menu.title}
                        </NavLink>
                    </li>
                ))
            }
        </ul>
    )
}
