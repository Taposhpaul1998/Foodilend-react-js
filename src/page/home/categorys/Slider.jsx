import { SwiperSlide } from "swiper/react";

export default function Slider({ slide }) {
    const { imgSrc, label, className } = slide;
    return (
        <SwiperSlide>
            <div className={`categories__cart categories__cart--${className}`}>
                <img src={imgSrc} alt="slide img" />
                <span>{label}</span>
            </div>
        </SwiperSlide>
    )
}
