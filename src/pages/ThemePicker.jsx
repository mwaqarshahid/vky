import React, { useEffect, useRef } from "react";
import themes from "../data/themes.json";

const ThemePicker = ({
  openTheme,
  setOpenTheme,
  themeColor,
  setThemeColor,
}) => {
  const panelRef = useRef(null);

  useEffect(() => {
    if (panelRef.current) panelRef.current.inert = !openTheme;
  }, [openTheme]);

  useEffect(() => {
    if (!openTheme) return undefined;

    const onPointerDown = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(".themepicker, .header__themebtn")) return;
      setOpenTheme(false);
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpenTheme(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openTheme, setOpenTheme]);

  return (
    <div
      ref={panelRef}
      className={`themepicker${openTheme ? " is-open" : ""}`}
      data-nosnippet=""
      aria-hidden={!openTheme}
    >
      <h3 className="themepicker__title">Select Theme</h3>
      <ul className="themepicker__list" id="theme-menu">
        {themes.map((theme) => {
          return (
            <li
              className={`themepicker__item ${
                themeColor === theme.id && "is-active"
              }`}
              key={theme.id}
            >
              <button
                type="button"
                className="themepicker__btn"
                aria-label={`select color theme ${theme.name}`}
                data-theme={theme.id}
                style={{
                  "--color-bg": theme.colors.background,
                }}
                onClick={() => setThemeColor(theme.id)}
              >
                <span
                  className="themepicker__name"
                  style={{
                    "--color-text": theme.colors.text,
                  }}
                >
                  {theme.name}
                </span>
                <span className="themepicker__palette">
                  <span
                    className="themepicker__hue themepicker__hue--primary"
                    style={{
                      backgroundColor: theme.colors.primary,
                    }}
                  ></span>
                  <span
                    className="themepicker__hue themepicker__hue--secondary"
                    style={{
                      backgroundColor: theme.colors.secondary,
                    }}
                  ></span>
                  <span
                    className="themepicker__hue themepicker__hue--border"
                    style={{
                      backgroundColor: theme.colors.border,
                    }}
                  ></span>
                  <span
                    className="themepicker__hue themepicker__hue--textoffset"
                    style={{
                      backgroundColor: theme.colors.textOffset,
                    }}
                  ></span>
                  <span
                    className="themepicker__hue themepicker__hue--text"
                    style={{
                      backgroundColor: theme.colors.text,
                    }}
                  ></span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        className="iconbtn themepicker__close"
        aria-label="Close theme picker"
        onClick={() => setOpenTheme(false)}
      >
        <svg
          className="icon"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4z"
          />
        </svg>
      </button>
    </div>
  );
};

export default ThemePicker;
