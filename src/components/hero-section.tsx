import { hero_img } from "@assets";
import { Search } from "@components";

const HeroSection = () => {
  return (
    <header>
      <img src={hero_img} alt="hero_banner" />
      <h1>
        Find <span className="text-gradient"> Movies </span> You'll Love Without
        the Hassle
      </h1>
      <Search />
    </header>
  );
};

export default HeroSection;
