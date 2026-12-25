import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { EffectCoverflow } from "swiper/modules";
import image1 from "../../assets/images/services-img1.jpg";
import image2 from "../../assets/images/services-img2.jpg";
import image3 from "../../assets/images/services-img3.jpg";
import image4 from "../../assets/images/services-img4.jpg";
import image5 from "../../assets/images/services-img5.jpg";

const cartItem = [
  {
    image: image1,
    title: "Software",
  },
  {
    image: image2,
    title: "Finance",
  },
  {
    image: image3,
    title: "Recruting",
  },
  {
    image: image4,
    title: "Management",
  },
  {
    image: image5,
    title: "Advertising",
  },
];

const Marketplace = () => {
  return (
    <div className="flex lg:flex-row flex-col items-center justify-between gap-8 md:gap-10 lg:gap-0 px-5 md:px-12 lg:px-37 2xl:px-50 py-10 md:py-14 lg:py-20 bg-[#3c65f5]">
      <div className="w-full lg:w-[40%]">
        <h2 className="text-[25px] md:text-[30px] lg:text-[35px] font-medium md:font-semibold lg:font-bold text-[#ffff]">
          Explore the Marketplace
        </h2>
        <p className="text-[14px] md:text-[16px] lg:text-[18px] text-[#ffff] pt-2 lg:pt-4 pb-6 lg:pb-8">
          Search and connect with the right candidates faster. Tell us what you
          are looking for and we will get to work for you.
        </p>
        <button className="border border-transparent hover:border-[#ffff] bg-[#05264e] hover:bg-transparent py-2 lg:py-2.5 2xl:py-3 px-6 md:px-7 lg:px-8 2xl:px-10 text-[#ffff] hover:text-[#ffffff] rounded-lg duration-500 active:scale-110">
          Explore
        </button>
      </div>
      <div className="w-full lg:w-[60%] hidden md:inline-block">
        <Swiper
          loop={true}
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={false}
          slidesPerView={"auto"}
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          breakpoints={{
            400: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          pagination={true}
          modules={[EffectCoverflow]}
          className="mySwiper"
        >
          {cartItem?.map((item, index) => (
            <div key={index}>
              <SwiperSlide>
                <div className="h-60 relative">
                  <img
                    className="h-full absolute top-0 rounded-2xl"
                    src={item?.image}
                  />
                  <div className="absolute w-full h-12 bg-linear-to-b from-[#05264e36] to-[#05264e] rounded-b-2xl bottom-0">
                    <h2 className=" text-[#ffff] text-center">{item?.title}</h2>
                  </div>
                </div>
              </SwiperSlide>
            </div>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Marketplace;
