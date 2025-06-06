import React, { useRef, useState, useEffect } from "react";
import "./SearchBar.scss";
import { ReactComponent as SearchIcon } from "../../Assets/Icons/DarkModeSearchIcon.svg";
import sadFace from "../../Assets/Icons/LogoutIcon.svg";

const SearchBar = ({ searchKeys = [], navigate, newData = [] }) => {
  const [searchActive, setSearchActive] = useState(false);
  const [inputFocus, setInputFocus] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [filteredKeys, setFilteredKeys] = useState(searchKeys.slice(0, 5));

  const searchRef = useRef(null);
  const searchMaineRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target) &&
        searchMaineRef.current &&
        !searchMaineRef.current.contains(event.target)
      ) {
        setInputFocus(false);
        setSearchActive(false);
        setInputVal("");
        setFilteredKeys(newData.slice(0, 5));
      }
    };

    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [newData]);

  const handleChange = (e) => {
    const value = e.target.value;
    setInputVal(value);
    const filtered = searchKeys.filter((item) =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredKeys(filtered);
  };

  return (
    <div
      ref={searchRef}
      className="search_main"
      style={{
        borderBottomLeftRadius: inputFocus ? "0" : "",
        borderBottomRightRadius: inputFocus ? "0" : "",
      }}
    >
      <div
        className={`search-bar ${searchActive ? "activeSearchBox" : ""}`}
        ref={searchMaineRef}
      >
        <input
          type="text"
          className={`search_input ${searchActive ? "activeSearchInput" : ""}`}
          placeholder="Search"
          style={{ backgroundColor: inputFocus ? "transparent" : undefined }}
          value={inputVal}
          onChange={handleChange}
          onFocus={() => setInputFocus(true)}
        />
        <div
          className={`search_icon ${searchActive ? "disableSearchIcon" : ""}`}
          onClick={() => {
            setSearchActive(!searchActive);
            setInputFocus(false);
          }}
        >
          <SearchIcon />
        </div>
      </div>

      <div
        className={`search_value ${
          !inputFocus ? "hiddenSuggestion" : "activeSuggestion"
        }`}
      >
        <p>Suggestions</p>
        <div className="suggestionList">
          {inputFocus &&
            filteredKeys.map((item, index) => {
              const handleClick = () => {
                if (item.title === "Support") {
                  const mailtoLink = `mailto:support@equityedge.co.uk?subject=${encodeURIComponent(
                    "Subject of the email"
                  )}&body=${encodeURIComponent("Body of the email")}`;
                  window.location.href = mailtoLink;
                } else {
                  navigate(item.path);
                }
                setInputFocus(false);
              };

              return (
                <div key={index} onClick={handleClick} className="content_list">
                  {item.icon}
                  <span>{item.title}</span>
                </div>
              );
            })}

          {filteredKeys.length === 0 && (
            <div className="no_list">
              <img src={sadFace} alt="not found" />
              <span>Page Not Found</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
