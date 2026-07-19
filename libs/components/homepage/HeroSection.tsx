import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Stack } from "@mui/material";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import { useReactiveVar } from "@apollo/client";
import { userVar } from "../../../apollo/store";
import HeroNavbar from "./HeroNavbar";
import HeaderFilter from "./HeaderFilter";

const destinations = [
 {
      id: 1,
    name: "Maldives · Islands",
    region: "Maldive\nIslands",
    desc: "Unplug from the world and step into pure paradise. Experience private overwater villas, crystal-clear turquoise lagoons, and bespoke coral reef excursions tailored entirely to your pace.",
    image: "/img/hero/maldive6.jpg",
  },
   {
    id: 2,
    name: "Tokyo · Japan",
    region: "Tokyo\nCity",
    desc: "A breathtaking destination surrounded by majestic mountains, ancient temples, and world-class ski resorts.",
    image: "/img/hero/tokyo2.jpg",
  },
  {
    id: 3,
    name: "Bali — Tropical Sanctuary & Soul",
    region: "Bali\nIndonesia",
    desc: "Tucked away in the Swiss Alps, offering an idyllic retreat for those seeking tranquility and adventure alike.",
    image: "/img/hero/bali2.jpg",
  },
  {
    id: 4,
    name: "Morocco — Desert & Culture",
    region: "Morocco",
    desc: "An enchanting blend of vibrant souks, stunning architecture, and the vast golden dunes of the Sahara.",
    image: "/img/hero/morocco.jpg",
  },
  {
    id: 5,
    name: "Spain — Culture & Coastal Elegance",
    region: "Spain\nCity & Coast",
    desc: "Home to stunning architecture, vibrant culture, and beautiful coastlines, Spain offers a diverse range of experiences for every traveler.",
    image: "/img/hero/Spain1.jpg",
  },
];

const total = destinations.length;

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const active = destinations[activeIndex];
  const user = useReactiveVar(userVar);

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

      <div className={"inner"}>
        {/* Navbar */}
        <HeroNavbar />

        <Stack
          className={"content"}
          direction={"row" as const}
          justifyContent="space-between"
          alignItems="flex-end"
        >
          {/* LEFT */}
          <div className={"left"}>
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

            {/* Action buttons */}
            <div className={"heroActions"}>
              <button className={"planBtn"} type="button">
                <span>Start Planning</span>
                <AutoAwesomeRoundedIcon />
              </button>
              {!user?._id && (
                <Link href="/signup" className={"signupBtn"}>
                  <span className={"signupIcon"}>
                    <PersonOutlineRoundedIcon />
                  </span>
                  <span>Sign Up</span>
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT — 3 ta card */}
          <div className={"cardsWrapper"}>
            <div className={`cards ${animating ? `slide-${direction}` : ""}`}>
              {visibleCards.map(({ dest, pos, idx }) => (
                <div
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
                  <div className={"cardInfo"}>
                    <p className={"cardRegion"}>{dest.region}</p>
                    <h3 className={"cardName"}>
                      {dest.name.split("\n").map((line, j) => (
                        <span key={j}>{line}<br /></span>
                      ))}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            <div className={"cardControls"}>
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
            </div>
          </div>
        </Stack>

        <div className={"filterWrapper"}>
          <HeaderFilter />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
