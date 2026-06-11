import React, { useState, useEffect } from "react";
import { Box, Stack } from "@mui/material";
import HeaderFilter from "./HeaderFilter";
import Top from "../Top";

const destinations = [
  {
    id: 1,
    region: "MALDIVES · INDIAN OCEAN",
    name: "MALDIVES\nISLANDS",
    desc: "A tropical paradise where crystal clear waters, white sandy beaches, and overwater villas form an unforgettable escape. Experience unparalleled luxury and stunning underwater marine life.",
    image: "/img/hero/hero1.jpg",
  },
  {
    id: 2,
    region: "Japan Alps",
    name: "Nagano\nPrefecture",
    desc: "A breathtaking destination surrounded by majestic mountains, ancient temples, and world-class ski resorts.",
    image: "/img/hero/hero-2.jpg",
  },
  {
    id: 3,
    region: "Sahara Desert · Morocco",
    name: "Marrakech\nMeronda",
    desc: "An enchanting blend of vibrant souks, stunning architecture, and the vast golden dunes of the Sahara.",
    image: "/img/hero/hero-4.jpg",
  },
  {
    id: 4,
    region: "Sierra Nevada · USA",
    name: "Yosemite\nNational Park",
    desc: "Home to towering waterfalls, ancient giant sequoias, and some of the most breathtaking vistas in North America.",
    image: "/img/hero/hero-6.jpg",
  },
  
  {
    id: 5,
    region: "Switzerland Alps",
    name: "Saint\nAntonien",
    desc: "Tucked away in the Swiss Alps, offering an idyllic retreat for those seeking tranquility and adventure alike.",
    image: "/img/hero/hero-3.jpg",
  },
  {
    id: 6,
    region: "Istanbul · Turkey",
    name: "Istanbul\nCity",
    desc: "A timeless city where East meets West, blending magnificent Ottoman architecture, vibrant bazaars, and breathtaking Bosphorus views.",
    image: "/img/hero/hero-1.jpg",
  },
];

const total = destinations.length;

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const active = destinations[activeIndex];

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => handleNext(), 6000);
    return () => clearInterval(interval);
  }, [activeIndex, animating]);

  const goTo = (index: number, dir: "next" | "prev") => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setAnimating(false), 600);
  };

  const handlePrev = () => goTo((activeIndex - 1 + total) % total, "prev");
  const handleNext = () => goTo((activeIndex + 1) % total, "next");

  // Ekranda: [active(0)] [next1(+1)] [next2(+2)]
  const idx0 = activeIndex;
  const idx1 = (activeIndex + 1) % total;
  const idx2 = (activeIndex + 2) % total;

  const visibleCards = [
    { dest: destinations[idx0], pos: "active" as const, idx: idx0 },
    { dest: destinations[idx1], pos: "next1" as const, idx: idx1 },
    { dest: destinations[idx2], pos: "next2" as const, idx: idx2 },
  ];

  return (
    <section className={"hero"}>
      {/* Backgrounds */}
      {destinations.map((dest, i) => (
        <div
          key={dest.id}
          className={`heroBg ${i === activeIndex ? "heroBgActive" : ""}`}
          style={{ backgroundImage: `url(${dest.image})` }}
          aria-hidden="true"
        />
      ))}

      <div className={"overlay"} aria-hidden="true" />
      <Top />

      <Box className={"inner"}>
        <Stack
          className={"content"}
          direction="row"
          justifyContent="space-between"
          alignItems="flex-end"
        >
          {/* LEFT */}
          <Box className={"left"}>
            <p className={`region ${animating ? "fadeOut" : "fadeIn"}`}>
              📍 {active.region}
            </p>
            <h1 className={`title ${animating ? "fadeOut" : "fadeIn"}`}>
              {active.name.split("\n").map((line, i) => (
                <span key={i}>{line}<br /></span>
              ))}
            </h1>
            <p className={`desc ${animating ? "fadeOut" : "fadeIn"}`}>
              {active.desc}
            </p>
            <button className={"discoverBtn"}>
              <span>Discover Location</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </Box>

          {/* RIGHT — 3 ta card */}
          <Box className={"cardsWrapper"}>
            <Box className={`cards ${animating ? `slide-${direction}` : ""}`}>
              {visibleCards.map(({ dest, pos, idx }) => (
                <Box
                  key={`${idx}-${pos}`}
                  className={`card card-${pos}`}
                  style={{ backgroundImage: `url(${dest.image})` }}
                  onClick={() => {
                    if (pos === "next1") goTo(idx, "next");
                    if (pos === "next2") goTo(idx, "next");
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={dest.name.replace("\n", " ")}
                >
                  <div className={"cardOverlay"} />
                  <Box className={"cardInfo"}>
                    <p className={"cardRegion"}>{dest.region}</p>
                    <h3 className={"cardName"}>
                      {dest.name.split("\n").map((line, j) => (
                        <span key={j}>{line}<br /></span>
                      ))}
                    </h3>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Controls */}
            <Box className={"cardControls"}>
              <button className={"controlBtn"} onClick={handlePrev} aria-label="Previous">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button className={"controlBtn"} onClick={handleNext} aria-label="Next">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
              <span className={"cardCounter"}>{activeIndex + 1} / {total}</span>
            </Box>
          </Box>
        </Stack>

        <Box className={"filterWrapper"}>
          <HeaderFilter />
        </Box>
      </Box>
    </section>
  );
};

export default HeroSection;