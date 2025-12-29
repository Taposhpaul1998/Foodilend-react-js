import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import veganImg from "/assets/image 20.png";
import meatImg from "/assets/image 21.png";
import dessertImg from "/assets/image 22.png";
import lunchImg from "/assets/image 23.png";
import chocolateImg from "/assets/image 24.png";
import breackfastImg from "/assets/image 25.png";


const sliderData = [
    {
        imgSrc: breackfastImg,
        label: "Breakfast",
        className: "break-fast"
    },
    {
        imgSrc: veganImg,
        label: "Vegan",
        className: "vegan"
    },
    {
        imgSrc: meatImg,
        label: "Meat",
        className: "meat"
    },
    {
        imgSrc: dessertImg,
        label: "Dessert",
        className: "dessert"
    },
    {
        imgSrc: lunchImg,
        label: "Lunch",
        className: "lunch"
    },
    {
        imgSrc: chocolateImg,
        label: "Chocolate",
        className: "chocoate"
    },
    // duplicate items for looping effect
    {
        imgSrc: breackfastImg,
        label: "Breakfast",
        className: "break-fast"
    },
    {
        imgSrc: veganImg,
        label: "Vegan",
        className: "vegan"
    },
    {
        imgSrc: meatImg,
        label: "Meat",
        className: "meat"
    },
    {
        imgSrc: dessertImg,
        label: "Dessert",
        className: "dessert"
    },
    {
        imgSrc: lunchImg,
        label: "Lunch",
        className: "lunch"
    },
    {
        imgSrc: chocolateImg,
        label: "Chocolate",
        className: "chocoate"
    }

]

export default function CategorysSlider() {
    return (
        <Swiper
            spaceBetween={40}
            loop={true}
            speed={2500}
            slidesPerView={1}
            autoplay={{
                delay: 2000,
                disableOnInteraction: false,
            }}
            breakpoints={{
                480: {
                    slidesPerView: 2,
                },
                685: {
                    slidesPerView: 3,
                },
                768: {
                    slidesPerView: 4,
                },
                992: {
                    slidesPerView: 5,
                },
                1280: {
                    slidesPerView: 6,
                }
            }}
            modules={[Autoplay]}>
            {
                sliderData.map((slide, index) => (
                    <SwiperSlide
                        key={index}>
                        <div className={`categories__cart categories__cart--${slide.className}`}>
                            <img src={slide.imgSrc} alt="slide img" />
                            <span>{slide.label}</span>
                        </div>
                    </SwiperSlide>
                ))
            }

        </Swiper>
    )
}
