import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import swiper1 from './div.swiper-container.png'
import swiper2 from './ctcocrlpb7f7ago8f5ng.jpg'
import swiper3 from './ctc1qctpb7f7ago87abg.jpg'
import swiper4 from './ctc35mviub3d1eolgb1g.jpg'
import swiper5 from './ct7jenfiub3d1eok754g.jpg'

import Navbar from '../Navbar/Navbar';
import Card from '../Card/Card';
import './Home.css';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

function Home() {
    return (

        <>
            <Navbar />
            <div className='Swipper'>
                <div className='swiper'>

                    <Swiper
                        spaceBetween={30}
                        centeredSlides={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        navigation={true}
                        modules={[Autoplay, Pagination, Navigation]}
                        className="mySwiper"
                    >
                        <SwiperSlide>
                            <img src={swiper1} />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={swiper5} />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={swiper2} />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={swiper3} />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={swiper4} />
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
            <Card />
        </>
    )
}

export default Home