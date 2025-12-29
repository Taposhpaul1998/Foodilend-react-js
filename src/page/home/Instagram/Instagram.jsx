import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import Instagramposts from './Instagramposts';

export default function Instagram() {
    return (
        <div className="instagram__wrapper ">
            <div className="container">
                <div className="instagram__title">
                    <div className="section__title">
                        <h2>Check out @foodieland on Instagram</h2>
                    </div>
                    <div className="section__discription">
                        <p>
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore
                        </p>
                        <p>magna aliqut enim ad minim </p>
                    </div>
                </div>
                <Instagramposts />
                <div className="instagram__btn">
                    <Link to='https://www.instagram.com' target="_blank"
                        className="btn btn__view--instagram">
                        Visit Our Instagram <FontAwesomeIcon className="instra__icon" icon={faInstagram} />
                    </Link>
                </div>
            </div>
        </div>
    )
}
