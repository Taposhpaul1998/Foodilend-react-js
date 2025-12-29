import bgImage from "/assets/Rectangle 8.png";
import veganImage from "/assets/image 20.png";
import meatImage from "/assets/image 21.png";
import onionImage from "/assets/onion.png";
import chefImage from "/assets/portrait-happy-male-chef-dressed-uniform 1.png";
import tomatuImage from "/assets/tomatu.png";

export default function LearnMoreRight() {
    return (
        <div className="learn__right">
            <img
                className="learn__right-bg-img"
                src={bgImage}
                alt="background image"
            />
            <img
                className="img__chef"
                src={chefImage}
                alt="chef image"
            />
            <img className="img__tomatu " src={tomatuImage} alt="tomatu image" />
            <img className="img__onion " src={onionImage} alt="onion image" />
            <img className="img__vegan " src={veganImage} alt="vegan image" />
            <img className="img__meat " src={meatImage} alt="meat image" />
        </div>
    )
}
