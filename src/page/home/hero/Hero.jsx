import 'swiper/css';
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Slide from "./Slide";

export default function Hero() {
    return (
        <section className="hero__wrapper ">
            <div className="container ">
                <Swiper
                    spaceBetween={20}
                    slidesPerView={1}
                    loop={true}
                    speed={2500}
                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                    }}
                    modules={[Autoplay]}
                >
                    <SwiperSlide>
                        <Slide />
                    </SwiperSlide>
                    <SwiperSlide>
                        <Slide />
                    </SwiperSlide>
                    <SwiperSlide>
                        <Slide />
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    )
}
