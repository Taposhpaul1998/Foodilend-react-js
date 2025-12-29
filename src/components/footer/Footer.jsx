import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <div className="footer__wrapper">
            <div className="container">
                <div className="footer__menu flex">
                    <div className="lego__text">
                        <Link to="/">
                            <h4 className="logo">
                                Foodieland<span>.</span>
                            </h4>
                        </Link>
                        <p>Lorem ipsum dolor sit amet, consectetuipisicing elit, </p>
                    </div>
                    <ul className="navber__list navber__list--footer flex">
                        <li>
                            <Link to="/src/pages/resipes.html">Resipes</Link>
                        </li>
                        <li>
                            <Link to="/src/pages/blog.html">Blog</Link>
                        </li>
                        <li>
                            <Link to="/src/pages/contact.html">Contact</Link>
                        </li>
                        <li>
                            <Link to="/src/pages/about.html">About Us</Link>
                        </li>
                    </ul>
                </div>
                <div className="footer__social">
                    <p>
                        © 2020 Flowbase. Powered by <span>Webflow</span>
                    </p>
                    <ul className="socile__icon footer__social--icon">
                        <li>
                            <Link to="https://www.facebook.com">
                                <FontAwesomeIcon icon={faFacebookF} />
                            </Link>
                        </li>
                        <li>
                            <Link to="https://www.twitter.com">
                                <FontAwesomeIcon icon={faTwitter} />
                            </Link>
                        </li>
                        <li>
                            <Link to="https://www.instagram.com">
                                <FontAwesomeIcon icon={faInstagram} />
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            {/* scrall up button  */}
            <div className="scrollup__btn">
                <i className="fa-solid fa-angle-up" />
            </div>
        </div>

    )
}
