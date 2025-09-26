import Slider from 'react-slick';
import { Link } from 'react-router-dom';

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const sliderData = [
  {
    title: "Find Your Perfect Style",
    subtitle: "Explore our latest collection of summer fashion.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
    link: "/products?category=women's clothing"
  },
  {
    title: "Weekly Tech Deals",
    subtitle: "Get up to 30% off on the newest gadgets.",
    image: "https://i.ibb.co.com/KpDqjfT8/images-4.jpg",
    link: "/products?category=electronics"
  },
  {
    title: "Elegant Jewelry",
    subtitle: "Pieces that tell your unique story.",
    image: "https://i.ibb.co.com/qhqbVYr/prahant-designing-studio-3-Kqqu-RXExow-unsplash.jpg",
    link: "/products?category=jewelery"
  }
];

const Slide = ({ slide }) => (
  <div className="relative h-[50vh] md:h-[85vh] outline-none">
    <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          {slide.title}
        </h1>
        <p className="text-lg md:text-2xl mb-8 drop-shadow-md">
          {slide.subtitle}
        </p>
        <Link to={slide.link}>
          <button className="bg-white text-gray-800 font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition duration-300 transform hover:scale-105">
            Shop Now
          </button>
        </Link>
      </div>
    </div>
  </div>
);


const HeroSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    fade: true,
    cssEase: 'linear',
    arrows: true 
  };

  return (
    <div className="w-full rounded-lg overflow-hidden">
      <Slider {...settings}>
        {sliderData.map((slide, index) => (
          <div key={index}>
            <Slide slide={slide} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroSlider;