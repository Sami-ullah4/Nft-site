import React, { useState } from "react";
import CollectionData from "./collectionData";

const TradingCollection = () => {
  const [activeTab, setActiveTab] = useState("collection");
  const [activeTime, setActiveTime] = useState("1H"); // keep consistent casing
  const data = CollectionData.collections;

  return (
    <div className="rounded-md border border-gray-400/40  backdrop-blur-md h-4/5 p-4 bg-transparent">
      {/* Top Tabs */}
      <div className="flex items-center gap-3">
        <h1
          className="text-white font-semibold cursor-pointer relative"
          onClick={() => setActiveTab("trending")}
        >
          Trending
          {activeTab === "trending" && (
            <span className="absolute left-0 right-0 mx-auto -bottom-2 h-[3px] w-6 rounded-full bg-white"></span>
          )}
        </h1>

        <p
          className="text-white font-extralight cursor-pointer relative"
          onClick={() => setActiveTab("collection")}
        >
          Collection
          {activeTab === "collection" && (
            <span className="absolute left-0 right-0 mx-auto -bottom-2 h-[3px] w-6 rounded-full bg-white"></span>
          )}
        </p>
      </div>

      <hr className="flex-1 border-t border-gray-400/40 mt-2" />

      {/* Time Buttons */}
      <div className="rounded-md h-10 w-[220px] flex gap-4 justify-center items-center my-4 bg-white/10 backdrop-blur-md border border-gray-400/30">
        {["1H", "4D", "7D", "30D"].map((time) => (
          <div
            key={time}
            onClick={() => setActiveTime(time)}
            className={`w-[35px] h-[30px] text-[12px] flex justify-center items-center text-white rounded-md cursor-pointer transition-all duration-200
              ${activeTime === time ? "bg-[#4E465F]" : "bg-transparent"}`}
          >
            {time}
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-scroll h-[70vh] scroll-hidden">
        <table className="w-full text-white text-sm">
          <thead className="sticky top-0 bg-[#1a1625]">
            <tr className="text-gray-400 text-xs">
              <th className="text-left py-3 px-2 font-normal">#</th>
              <th className="text-left py-3 px-2 font-normal">COLLECTION</th>
              <th className="text-left py-3 px-2 font-normal">FLOOR PRICE</th>
              <th className="text-left py-3 px-2 font-normal">FLOOR CHANGE</th>
              <th className="text-left py-3 px-2 font-normal">VOLUME</th>
              <th className="text-left py-3 px-2 font-normal">VOLUME CHANGE</th>
              <th className="text-left py-3 px-2 font-normal">ITEMS</th>
              <th className="text-left py-3 px-2 font-normal">OWNERS</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => {
              const timingData = item.timing?.[activeTime] || {};

              return (
                <tr
                  key={item.id}
                  className="border-t border-gray-400/10 hover:bg-white/5 transition-colors"
                >
                  <td className="py-3 px-2 text-gray-400">{index + 1}</td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-md bg-gray-700 flex-shrink-0"></div>
                      <span className="font-medium">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <div>
                      <div className="font-medium">{item.floorPrice}</div>
                      <div className="text-xs text-gray-400">
                        {item.floorPriceEth}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span
                      className={
                        (timingData.floorChange || item.floorChange)?.startsWith("+")
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    >
                      {timingData.floorChange || item.floorChange}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <div>
                      <div className="font-medium">
                        {timingData.volume || item.volume}
                      </div>
                      <div className="text-xs text-gray-400">
                        {item.volumeEth}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span
                      className={
                        (timingData.volumeChange || item.volumeChange)?.startsWith("+")
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    >
                      {timingData.volumeChange || item.volumeChange}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-gray-300">{item.items}</td>
                  <td className="py-3 px-2 text-gray-300">{item.owners}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TradingCollection;
