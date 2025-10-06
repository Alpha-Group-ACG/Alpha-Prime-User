import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { useEffect, useState } from "react";
dayjs.extend(utc);
dayjs.extend(timezone);

export function validateEmail(email) {
  const validRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return validRegex.test(email);
}
export const FormatUSD = (data) => {
  return Number(data)?.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
};

export const cleanObject = (obj) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value != null && value !== "")
  );
};

export function capitalizeFirstLetter(str) {
  return str.slice(0, 1).toUpperCase() + str.slice(1, str.length);
}

export function convertSnakeCaseToDefault(str) {
  return str
    .split("_")
    .map((item) => capitalizeFirstLetter(item))
    .join(" ");
}
export function createFormData(data) {
  const formdata = new FormData();

  for (let key in data) {
    if (data.hasOwnProperty(key)) {
      formdata.append(key, data[key]);
    }
  }

  return formdata;
}

export function formatUTCDate(
  dateString,
  dayOfWeeks = false,
  includeTime = false
) {
  if (!dateString) {
    return "N/A"; // Return "N/A" if no date string is provided
  }

  const date = new Date(dateString);

  // Check if the conversion to Date was successful
  if (isNaN(date.getTime())) {
    return "N/A"; // Return "N/A" if the date is invalid
  }

  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const year = date.getUTCFullYear();

  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const dayOfWeek = daysOfWeek[date.getUTCDay()];

  let formattedDate = `${day}-${month}-${year}`;
  if (dayOfWeeks) {
    formattedDate += ` (${dayOfWeek})`;
  }

  if (includeTime) {
    const hours = date.getUTCHours();
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");
    const seconds = String(date.getUTCSeconds()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    const formattedHours = String(hours % 12 || 12).padStart(2, "0");

    const time = `${formattedHours}:${minutes}:${seconds} ${ampm}`;
    formattedDate += ` ${time}`;
  }

  return formattedDate;
}

export function generateRandomId(length = 20) {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const timestamp = Date.now().toString(); // Get the numeric value from Date.now()
  const alphanumericLength = length - timestamp.length; // Calculate space for alphanumeric part

  // Generate the alphanumeric part
  let alphanumericPart = Array.from(
    { length: alphanumericLength },
    () => characters[Math.floor(Math.random() * characters.length)]
  ).join("");

  // Combine the alphanumeric part with the timestamp
  let combinedId = alphanumericPart + timestamp;

  // Shuffle the combined string to mix alphanumeric and numeric parts
  let shuffledId = combinedId
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");

  return shuffledId;
}

export const formatDateInTimeZone = (
  date,
  format = "DD-MM-YYYY",
  timeZone = "America/Chicago"
) => {
  if (!date) {
    return "N/A"; // Return "N/A" if no date is provided
  }

  // Check for valid date
  const dayjsDate = dayjs(date);
  if (!dayjsDate.isValid()) {
    return "Invalid date";
  }

  // Convert date to the desired timezone and format it
  return dayjsDate.utc().tz(timeZone).format(format);
};

export const getClassForValue = (value) => {
  if (value > 0) return "positive_value";
  if (value < 0) return "negative_value";
  return ""; // Default class if value is zero or undefined
};


export function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}