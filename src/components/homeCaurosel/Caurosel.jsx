import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
    partialVisibilityGutter: 10, // show 40px of next/prev card
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    partialVisibilityGutter: 10,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    partialVisibilityGutter: 10,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    partialVisibilityGutter: 10,
  },
};

// Custom Arrows
const CustomLeftArrow = ({ onClick }) => (
  <button onClick={onClick} className="absolute top-1/2 -left-1  z-10">
    <ChevronLeft className="text-black" size={40} />
  </button>
);

const CustomRightArrow = ({ onClick }) => (
  <button onClick={onClick} className="absolute top-1/2 -right-1  z-10">
    <ChevronRight className="text-black" size={40} />
  </button>
);

const Caurosel = () => {
  const images = [
    "https://picsum.photos/id/1015/600/400",
    "https://picsum.photos/id/1016/600/400",
    "https://picsum.photos/id/1018/600/400",
    "https://picsum.photos/id/1020/600/400",
    "https://picsum.photos/id/1024/600/400",
  ];

  return (
    <div className="w-full py-10 relative">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Image Carousel
      </h2>

      <div className="max-w-6xl mx-auto relative">
        <Carousel
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={2500}
          customLeftArrow={<CustomLeftArrow />}
          customRightArrow={<CustomRightArrow />}
          arrows={true}
        //   centerMode={true}
          partialVisible={true} // 👈 enables half-card view
          itemClass="px-2"
        >
          {images.map((img, index) => (
            <div key={index} className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={img}
                alt={`Slide ${index + 1}`}
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default Caurosel;
