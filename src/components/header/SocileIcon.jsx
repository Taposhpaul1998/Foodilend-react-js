import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom'

export default function SocileIcon() {
    return (
        <ul className="socile__icon flex">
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
    )
}
