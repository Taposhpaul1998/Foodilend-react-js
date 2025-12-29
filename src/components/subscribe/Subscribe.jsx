import "./subscribe.css"
import leftImg from "/assets/kisspng-salad-salad-fresh-food-healthylife-vegetables-vegetarian-5d42e3a7cb8543 1.png"
import rightImg from "/assets/Photo-subscribe-bg.png"

export default function Subscribe() {
    return (
        <div className="subscribe__wrapper">
            <div className="container subscribe__wrapper--container">
                <div className="subscribe__title ">
                    <div className="section__title">
                        <h2>Deliciousness to your inbox</h2>
                    </div>
                    <div className="section__discription">
                        <p>
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqut enim ad minim{" "}
                        </p>
                    </div>
                </div>
                <form id="subscribeForm" className="subscribe__input">
                    <input type="email" id="email" placeholder="Your email address..." />
                    <button type="submit" className="btn subscribe__btn ">
                        Subscribe
                    </button>
                </form>
                <img
                    className="subscribe__bg--left"
                    src={leftImg}
                    alt="subscribe background left"
                />
                <img
                    className="subscribe__bg--right"
                    src={rightImg}
                    alt="subscribe background right"
                />
            </div>
        </div>
    )
}
