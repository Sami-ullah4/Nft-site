import React from "react";
import homeImage from "../../assets/homeImage.png";
import homeBlure from "../../assets/home_blure.png";
import nft_bar from "../../assets/nft_bar.png";
import Wrapper from "../../components/wrapper";
import TradingCollection from "../../components/homeTalble/TradingCollection";
import HomeFeature from "../../components/homeFeatureCollection/homeFeature";
import Caurosel from "../../components/homeCaurosel/Caurosel";

const Home = () => {
  return (
    <>
      <div className="flex flex-col gap-10">
        {/* Top Section (hero) */}
        <div className="lg:flex lg:min-h-screen">
          {/* Left Content */}
          <div className="pt-28 flex-1 flex flex-col gap-8 px-6 lg:px-12">
            <h1 className="text-white text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              Elevate <br /> your collection <br />
              with Exclusive <br />
              <span className="block">
                AI-Generated{" "}
                <span className="text-[#9F8FC1] relative inline-block">
                  NFT
                  <img
                    src={nft_bar}
                    alt=""
                    className="absolute right-0 -bottom-2 -translate-y-1/2"
                  />
                </span>
              </span>
              Masterpieces
            </h1>

            <p className="text-light_purple max-w-xl">
              Welcome to xNFTs: Where AI Art Meets Exclusivity. Explore a
              curated collection of cutting-edge digital masterpieces,
              redefining the horizon for art enthusiasts. Elevate your
              experience with the pinnacle of quality and uniqueness in the
              world of NFTs.
            </p>

            {/* Mobile Image (only shown on small screens) */}
            <div className="lg:hidden">
              <img
                src={homeImage}
                alt="Home"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Stats */}
            <div className="flex gap-8">
              {[
                { value: "10K", label: "Artwork" },
                { value: "32K", label: "Collectors" },
                { value: "42K", label: "Transactions" },
              ].map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <h2 className="text-4xl sm:text-5xl text-light_purple font-bold">
                    {stat.value}
                  </h2>
                  <p className="text-white">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button className="bg-light_purple rounded-full px-8 py-3 text-white hover:opacity-90 transition">
                Explore
              </button>
              <button className="bg-transparent border border-light_purple rounded-full px-8 py-3 text-light_purple hover:bg-light_purple hover:text-white transition">
                Learn More
              </button>
            </div>
          </div>

          {/* Desktop Image Section */}
          <div className="hidden lg:flex flex-1 relative min-h-screen">
            <img
              src={homeImage}
              alt="Home"
              className="w-full h-full object-cover"
            />
            <img
              src={homeBlure}
              alt="Overlay"
              className="absolute -right-[8%] -bottom-[10%] w-[80%] h-auto object-contain opacity-70 pointer-events-none"
            />
          </div>
        </div>

        {/* Trending Section */}
        <h2 className="text-white text-3xl sm:text-4xl font-bold">Trending Collections</h2>
        <TradingCollection />
        <Caurosel />
        <HomeFeature />
      </div>
    </>
  );
};

export default Home;
