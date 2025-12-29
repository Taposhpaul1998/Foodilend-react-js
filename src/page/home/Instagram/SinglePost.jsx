
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { faEllipsis } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import ovalImg from '/assets/Oval.png';
import likesImg from '/assets/likes-img.png';

export default function SinglePost({ imgSrc }) {
    return (
        <div className="single__post">
            <div className="post__header flex">
                <div className="post__icon-name flex">
                    <img src={ovalImg} alt="logo image" />
                    <div className="name__address">
                        <span className="name">
                            Foodieland.
                            <svg
                                width={9}
                                height={8}
                                viewBox="0 0 9 8"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M4.34733 0.373535L5.30024 0.994874L6.43781 0.987355L6.90353 2.02524L7.86457 2.63393L7.69524 3.75885L8.17464 4.79049L7.42401 5.64528L7.26956 6.77233L6.17596 7.0856L5.4367 7.95024L4.34733 7.62254L3.25796 7.95024L2.5187 7.0856L1.4251 6.77233L1.27065 5.64528L0.52002 4.79049L0.999421 3.75885L0.830085 2.63393L1.79113 2.02524L2.25685 0.987355L3.39442 0.994874L4.34733 0.373535ZM5.35949 3.09455L3.83703 4.71099L3.33518 4.17815C3.21805 4.05379 3.02228 4.04793 2.89791 4.16506C2.77355 4.2822 2.76769 4.47797 2.88482 4.60233L3.61185 5.37424C3.73397 5.5039 3.94009 5.5039 4.06221 5.37424L5.80985 3.51873C5.92698 3.39436 5.92112 3.19859 5.79675 3.08146C5.67239 2.96433 5.47662 2.97019 5.35949 3.09455Z"
                                    fill="#3897F0"
                                />
                            </svg>
                        </span>
                        <span>Tokyo, Japan</span>
                    </div>
                </div>
                <FontAwesomeIcon icon={faEllipsis} />
            </div>
            <div className="post__slider">
                <div className="slider__img">
                    <img src={imgSrc} alt="post image" />
                    <div className="img__number">
                        <span>1/3</span>
                    </div>
                </div>
            </div>
            <div className="post__bottom">
                <div className="bottom__icon flex">
                    <div className="icon__left">
                        <FontAwesomeIcon icon={faHeart} />
                        <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M17.5467 8.70686C17.5467 4.00876 13.7381 0.200195 9.03999 0.200195C4.34189 0.200195 0.533325 4.00876 0.533325 8.70686C0.533325 13.405 4.34189 17.2135 9.03999 17.2135C10.0654 17.2135 11.474 16.8395 13.2659 16.0913L16.1634 17.2216L16.2493 17.2495C16.6238 17.3477 17.0207 17.1516 17.1649 16.7822C17.2225 16.6344 17.2333 16.4725 17.1958 16.3184L16.3879 12.9958L16.5202 12.6792C17.2045 11.0124 17.5467 9.68828 17.5467 8.70686ZM15.4365 12.2643L15.1699 12.8957L15.8933 15.8709L13.2511 14.8402L12.5295 15.1395C11.0078 15.7536 9.8323 16.0533 9.04 16.0533C4.98255 16.0533 1.69333 12.7641 1.69333 8.70667C1.69333 4.64921 4.98255 1.36 9.04 1.36C13.0975 1.36 16.3867 4.64921 16.3867 8.70667C16.3867 9.5152 16.075 10.7137 15.4365 12.2643Z"
                                fill="#262626"
                            />
                        </svg>
                        <svg
                            width={18}
                            height={16}
                            viewBox="0 0 18 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M17.5749 1.0732L9.3117 15.1893C9.05154 15.6337 8.38437 15.5439 8.25095 15.0465L6.12401 7.11552L6.10648 7.09073C6.09068 7.06337 6.07736 7.03525 6.06646 7.00665L0.251119 1.19032C-0.114261 0.824938 0.144516 0.200195 0.661241 0.200195H17.0744C17.5224 0.200195 17.8013 0.686548 17.5749 1.0732ZM15.4867 2.34366L7.31137 7.0637L9.01176 13.4051L15.4867 2.34366ZM2.06147 1.35997L14.8719 1.35924L6.75012 6.04835L2.06147 1.35997Z"
                                fill="#262626"
                            />
                        </svg>
                    </div>
                    <i className="fa-regular fa-bookmark" />
                </div>
                <div className="likes__info ">
                    <img src={likesImg} alt="likes image" />
                    <p>
                        Liked by <span>craig_love</span> and <span>44,686</span>
                    </p>
                </div>
                <p>
                    <span>Foodieland.</span> The vegetables dishes need to have certain
                    vitamin for those people
                </p>
                <span className="post__date">September 19</span>
            </div>
        </div>
    )
}
