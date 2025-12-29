import { Link } from 'react-router-dom';
import LearnMoreRight from './learnMoreRight';


export default function LearnMore() {
    return (
        <div className="learn__more-wrapper ">
            <div className="container flex learn__more--container">
                <div className="learn__left  ">
                    <div className="section__title learn__section--title  ">
                        <h2>Everyone can be a </h2>
                        <h2>chef in their own kitchen</h2>
                    </div>
                    <div className="section__discription learn__section--discription  ">
                        <p>
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqut enim ad minim
                        </p>
                    </div>
                    <Link className="btn learn--btn" to="/src/pages/blog">
                        Learn More
                    </Link>
                </div>
                <LearnMoreRight />
            </div>
        </div>
    )
}
