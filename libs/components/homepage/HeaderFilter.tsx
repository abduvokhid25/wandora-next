// @ts-nocheck
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Stack, Box, Slider, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import PeopleIcon from "@mui/icons-material/People";
import { useRouter } from "next/router";
import useDeviceDetect from "../../hooks/useDeviceDetect";
import { TourDestination } from "../../enums/tour.enum";

const DESTINATION_IMAGES: Record<TourDestination, string> = {
  [TourDestination.TURKEY]:      '/img/destinations/istanbul.jpg',
  [TourDestination.MALDIVES]:    '/img/destinations/maldiv2.jpg',
  [TourDestination.JAPAN]:       '/img/destinations/tokyo.jpg',
  [TourDestination.DUBAI]:       '/img/destinations/dubai.jpg',
  [TourDestination.SPAIN]:       '/img/destinations/barcelona.jpg',
  [TourDestination.FRANCE]:      '/img/destinations/paris.jpg',
  [TourDestination.BALI]:        '/img/hero/herobali.png',
  [TourDestination.SWITZERLAND]: '/img/hero/hero-3.jpg',
  [TourDestination.ITALY]:       '/img/hero/venice_festival.jpg',
  [TourDestination.MOROCCO]:     '/img/hero/hero-4.jpg',
};

export enum TourDays {
  ONE_TO_THREE = "1-3 days",
  FOUR_TO_SEVEN = "4-7 days",
  ONE_TO_TWO_WEEKS = "1-2 weeks",
  MORE_THAN_TWO_WEEKS = "2+ weeks",
}

const DAYS_TO_RANGE: Record<string, { start: number; end: number }> = {
  [TourDays.ONE_TO_THREE]:       { start: 1,  end: 3  },
  [TourDays.FOUR_TO_SEVEN]:      { start: 4,  end: 7  },
  [TourDays.ONE_TO_TWO_WEEKS]:   { start: 7,  end: 14 },
  [TourDays.MORE_THAN_TWO_WEEKS]:{ start: 14, end: 30 },
};

interface SearchFilter {
  destination?: string;
  days?: string;
  priceRange?: { start: number; end: number };
  guests?: number;
}

const HeaderFilter = () => {
  const router = useRouter();
  const device = useDeviceDetect();
  const destinationRef = useRef<HTMLDivElement>(null);
  const daysRef = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);
  const guestsRef = useRef<HTMLDivElement>(null);

  const [searchFilter, setSearchFilter] = useState<SearchFilter>({
    priceRange: { start: 0, end: 10000 },
    guests: 1,
  });

  const [openDestination, setOpenDestination] = useState(false);
  const [openDays, setOpenDays] = useState(false);
  const [openPrice, setOpenPrice] = useState(false);
  const [openGuests, setOpenGuests] = useState(false);

  const destinations = Object.values(TourDestination);
  const days = Object.values(TourDays);

  /** LIFECYCLES **/
  useEffect(() => {
    const clickHandler = (event: MouseEvent) => {
      if (!destinationRef.current?.contains(event.target as Node)) {
        setOpenDestination(false);
      }
      if (!daysRef.current?.contains(event.target as Node)) {
        setOpenDays(false);
      }
      if (!priceRef.current?.contains(event.target as Node)) {
        setOpenPrice(false);
      }
      if (!guestsRef.current?.contains(event.target as Node)) {
        setOpenGuests(false);
      }
    };

    document.addEventListener("mousedown", clickHandler);
    return () => document.removeEventListener("mousedown", clickHandler);
  }, []);

  /** HANDLERS **/
  const destinationSelectHandler = useCallback(
    (value: string) => {
      setSearchFilter({ ...searchFilter, destination: value });
      setOpenDestination(false);
      setOpenDays(true);
    },
    [searchFilter]
  );

  const daysSelectHandler = useCallback(
    (value: string) => {
      setSearchFilter({ ...searchFilter, days: value });
      setOpenDays(false);
    },
    [searchFilter]
  );

  const priceChangeHandler = useCallback(
    (_: Event, newValue: number | number[]) => {
      const [start, end] = newValue as number[];
      setSearchFilter({
        ...searchFilter,
        priceRange: { start, end },
      });
    },
    [searchFilter]
  );

  const guestsChangeHandler = useCallback(
    (type: "inc" | "dec") => {
      const current = searchFilter.guests || 1;
      if (type === "inc" && current < 20) {
        setSearchFilter({ ...searchFilter, guests: current + 1 });
      }
      if (type === "dec" && current > 1) {
        setSearchFilter({ ...searchFilter, guests: current - 1 });
      }
    },
    [searchFilter]
  );

  const pushSearchHandler = async () => {
    try {
      const query = {
        page: 1,
        limit: 9,
        sort: "createdAt",
        direction: "DESC",
        search: {
          ...(searchFilter.destination && { destinationList: [searchFilter.destination] }),
          ...(searchFilter.priceRange && { pricesRange: searchFilter.priceRange }),
          ...(searchFilter.guests && searchFilter.guests > 1 && { guestsRange: { start: searchFilter.guests, end: 100 } }),
          ...(searchFilter.days && DAYS_TO_RANGE[searchFilter.days] && { durationsRange: DAYS_TO_RANGE[searchFilter.days] }),
        },
      };

      await router.push(`/tours?input=${JSON.stringify(query)}`);
    } catch (err) {
      console.log("ERROR, pushSearchHandler:", err);
    }
  };

  if (device === 'mobile') {
		return <div>HEADER FILTER MOBILE</div>;
	} else {

  return (
    <Stack className={"header-filter"}>
      {/* Destination */}
      <Box
        className={"filter-item"}
        ref={destinationRef}
      >
        <Box
          className={`filter-box ${openDestination ? "active" : ""}`}
          onClick={() => {
            setOpenDestination((prev) => !prev);
            setOpenDays(false);
            setOpenPrice(false);
            setOpenGuests(false);
          }}
        >
          <LocationOnIcon className={"filter-icon"} />
          <Box className={"filter-text"}>
            <span className={"filter-label"}>Destination</span>
            <span className={"filter-value"}>
              {searchFilter.destination || "Select destination"}
            </span>
          </Box>
          <ExpandMoreIcon
            className={`arrow ${openDestination ? "rotate" : ""}`}
          />
        </Box>

        {/* Destination Dropdown */}
        {openDestination && (
          <Box className={"filter-dropdown destination-dropdown"}>
            {destinations.map((dest) => (
              <Box
                key={dest}
                className={`dropdown-item ${
                  searchFilter.destination === dest ? "selected" : ""
                }`}
                onClick={() => destinationSelectHandler(dest)}
              >
                <img
                  src={DESTINATION_IMAGES[dest as TourDestination]}
                  alt={dest}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <span>{dest}</span>
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <Box className={"filter-divider"} />

      {/* Days */}
      <Box className={"filter-item"} ref={daysRef}>
        <Box
          className={`filter-box ${openDays ? "active" : ""}`}
          onClick={() => {
            setOpenDays((prev) => !prev);
            setOpenDestination(false);
            setOpenPrice(false);
            setOpenGuests(false);
          }}
        >
          <CalendarTodayIcon className={"filter-icon"} />
          <Box className={"filter-text"}>
            <span className={"filter-label"}>Duration</span>
            <span className={"filter-value"}>
              {searchFilter.days || "Select days"}
            </span>
          </Box>
          <ExpandMoreIcon className={`arrow ${openDays ? "rotate" : ""}`} />
        </Box>

        {/* Days Dropdown */}
        {openDays && (
          <Box className={"filter-dropdown days-dropdown"}>
            {days.map((day) => (
              <Box
                key={day}
                className={`dropdown-item ${
                  searchFilter.days === day ? "selected" : ""
                }`}
                onClick={() => daysSelectHandler(day)}
              >
                <span>{day}</span>
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <Box className={"filter-divider"} />

      {/* Price Range */}
      <Box className={"filter-item"} ref={priceRef}>
        <Box
          className={`filter-box ${openPrice ? "active" : ""}`}
          onClick={() => {
            setOpenPrice((prev) => !prev);
            setOpenDestination(false);
            setOpenDays(false);
            setOpenGuests(false);
          }}
        >
          <AttachMoneyIcon className={"filter-icon"} />
          <Box className={"filter-text"}>
            <span className={"filter-label"}>Price Range</span>
            <span className={"filter-value"}>
              ${searchFilter.priceRange?.start?.toLocaleString()} — $
              {searchFilter.priceRange?.end?.toLocaleString()}
            </span>
          </Box>
          <ExpandMoreIcon className={`arrow ${openPrice ? "rotate" : ""}`} />
        </Box>

        {/* Price Dropdown */}
        {openPrice && (
          <Box
            className={"filter-dropdown price-dropdown"}
            onClick={(e: any) => e.stopPropagation()}
          >
            <Typography className={"price-title"}>
              Budget per person
            </Typography>
            <Slider
              value={[
                searchFilter.priceRange?.start || 0,
                searchFilter.priceRange?.end || 10000,
              ]}
              onChange={priceChangeHandler}
              min={0}
              max={10000}
              step={100}
              valueLabelDisplay="auto"
              valueLabelFormat={(v: any) => `$${v.toLocaleString()}`}
              className={"price-slider"}
            />
            <Box className={"price-labels"}>
              <span>${searchFilter.priceRange?.start?.toLocaleString()}</span>
              <span>${searchFilter.priceRange?.end?.toLocaleString()}</span>
            </Box>
          </Box>
        )}
      </Box>

      <Box className={"filter-divider"} />

      {/* Guests */}
      <Box className={"filter-item"} ref={guestsRef}>
        <Box
          className={`filter-box ${openGuests ? "active" : ""}`}
          onClick={() => {
            setOpenGuests((prev) => !prev);
            setOpenDestination(false);
            setOpenDays(false);
            setOpenPrice(false);
          }}
        >
          <PeopleIcon className={"filter-icon"} />
          <Box className={"filter-text"}>
            <span className={"filter-label"}>Guests</span>
            <span className={"filter-value"}>
              {searchFilter.guests} {searchFilter.guests === 1 ? "person" : "people"}
            </span>
          </Box>
          <ExpandMoreIcon className={`arrow ${openGuests ? "rotate" : ""}`} />
        </Box>

        {/* Guests Dropdown */}
        {openGuests && (
          <Box
            className={"filter-dropdown guests-dropdown"}
            onClick={(e: any) => e.stopPropagation()}
          >
            <Typography className={"guests-title"}>Number of guests</Typography>
            <Box className={"guests-counter"}>
              <button
                className={"counter-btn"}
                onClick={() => guestsChangeHandler("dec")}
                disabled={searchFilter.guests === 1}
              >
                −
              </button>
              <span className={"counter-value"}>{searchFilter.guests}</span>
              <button
                className={"counter-btn"}
                onClick={() => guestsChangeHandler("inc")}
                disabled={searchFilter.guests === 20}
              >
                +
              </button>
            </Box>
          </Box>
        )}
      </Box>

      {/* Search Button */}
      <Box className={"search-btn"} onClick={pushSearchHandler}>
        <SearchIcon />
        <span>Search</span>
      </Box>
    </Stack>
  );}
};

export default HeaderFilter;
