import React, { useCallback, useEffect, useRef, useState } from "react";
import avatar from "../assets/images/waqar-avatar.jpg";
import navItems from "../data/navItems.json";
import { LINKS, PERSONAL } from "../shared/contants";
import { getStickyOffset, scrollToSection } from "../shared/scroll";

// Matches $breakpoints lg in src/assets/styles/utils/_variables.scss
const DESKTOP_NAV_MIN = 940;

const Header = ({ openTheme, setOpenTheme }) => {
  const [navItem, setNavItem] = useState("home");
  const [toggleNavBtn, setToggleNavBtn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lockedScrollYRef = useRef(0);
  const restoreScrollRef = useRef(true);
  // While a nav click is scrolling, keep the highlight on the chosen
  // section instead of lighting every section the animation passes.
  const pinnedSectionRef = useRef(null);
  const pinStartedAtRef = useRef(0);
  const pinReleaseTimerRef = useRef(null);
  const syncAfterPinRef = useRef(() => {});

  useEffect(() => {
    const sectionItems = navItems.filter((item) => item.path !== "home");

    const resolveActiveSection = () => {
      const activationLine = getStickyOffset();
      const scrollHeight = (
        document.scrollingElement || document.documentElement
      ).scrollHeight;
      const maxScroll = scrollHeight - window.innerHeight;

      // The mobile menu fixes the body, which collapses the document to
      // the viewport. That used to look like the bottom of the page and
      // forced Resume. Only the real end of a tall page should do that.
      if (maxScroll > 24 && window.scrollY >= maxScroll - 2) {
        return sectionItems[sectionItems.length - 1]?.path ?? "home";
      }

      let active = "home";
      for (const item of sectionItems) {
        const section = document.getElementById(item.path);
        if (!section) continue;
        // Scroll offsets land on whole pixels, so the section can sit
        // a fraction below the header line. Treat that as arrived.
        const sectionTop = Math.floor(section.getBoundingClientRect().top);
        if (sectionTop <= Math.ceil(activationLine)) {
          active = item.path;
        }
      }
      return active;
    };

    const clearPinReleaseTimer = () => {
      if (pinReleaseTimerRef.current === null) return;
      window.clearTimeout(pinReleaseTimerRef.current);
      pinReleaseTimerRef.current = null;
    };

    const applyActiveSection = () => {
      // While the menu lock is on, scrollY is 0 and the section positions
      // belong to the frozen page. Keep the highlight from before it opened.
      if (document.body.classList.contains("no-scroll")) return;

      const nextScrolled = window.scrollY > 8;
      setScrolled((current) =>
        current === nextScrolled ? current : nextScrolled
      );

      const pinned = pinnedSectionRef.current;
      if (pinned) {
        // Drop the pin once the clicked section is actually on screen.
        // Until then the click's highlight stays put.
        if (resolveActiveSection() !== pinned) return;
        pinnedSectionRef.current = null;
        clearPinReleaseTimer();
      }

      const active = resolveActiveSection();
      setNavItem((current) => (current === active ? current : active));
    };

    // Scroll events keep resetting this. It only fires after the motion
    // stops, so a missing scrollend cannot leave the old section lit.
    const armPinRelease = () => {
      clearPinReleaseTimer();
      pinReleaseTimerRef.current = window.setTimeout(() => {
        pinReleaseTimerRef.current = null;
        if (!pinnedSectionRef.current) return;
        pinnedSectionRef.current = null;
        applyActiveSection();
      }, 400);
    };
    syncAfterPinRef.current = armPinRelease;

    const releasePinForUserScroll = (event) => {
      if (!pinnedSectionRef.current) return;
      // A tap can emit a small touchmove. Ignore that so the highlight
      // stays on the item that was just chosen.
      if (
        event?.type === "touchmove" &&
        performance.now() - pinStartedAtRef.current < 400
      ) {
        return;
      }
      pinnedSectionRef.current = null;
      clearPinReleaseTimer();
      applyActiveSection();
    };

    let frameId = null;
    const scheduleActiveUpdate = () => {
      if (pinnedSectionRef.current) armPinRelease();
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        applyActiveSection();
      });
    };

    const onResize = () => {
      if (window.innerWidth >= DESKTOP_NAV_MIN) setToggleNavBtn(false);
      applyActiveSection();
    };

    applyActiveSection();
    window.addEventListener("scroll", scheduleActiveUpdate, { passive: true });
    window.addEventListener("scrollend", releasePinForUserScroll);
    window.addEventListener("wheel", releasePinForUserScroll, { passive: true });
    window.addEventListener("touchmove", releasePinForUserScroll, {
      passive: true,
    });
    window.addEventListener("resize", onResize);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      clearPinReleaseTimer();
      syncAfterPinRef.current = () => {};
      window.removeEventListener("scroll", scheduleActiveUpdate);
      window.removeEventListener("scrollend", releasePinForUserScroll);
      window.removeEventListener("wheel", releasePinForUserScroll);
      window.removeEventListener("touchmove", releasePinForUserScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const scrollToInstant = useCallback((top) => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, top);
    root.style.scrollBehavior = previous;
  }, []);

  const unlockPageScroll = useCallback(() => {
    const body = document.body;
    if (!body.classList.contains("no-scroll")) return;
    const saved = lockedScrollYRef.current;
    body.classList.remove("no-scroll");
    body.style.removeProperty("--nav-scroll-top");
    if (restoreScrollRef.current) scrollToInstant(saved);
  }, [scrollToInstant]);

  useEffect(() => {
    if (!toggleNavBtn) return undefined;

    restoreScrollRef.current = true;
    lockedScrollYRef.current = window.scrollY;
    const body = document.body;
    body.style.setProperty(
      "--nav-scroll-top",
      `-${lockedScrollYRef.current}px`
    );
    body.classList.add("no-scroll");

    const onKeyDown = (event) => {
      if (event.key === "Escape") setToggleNavBtn(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unlockPageScroll();
    };
  }, [toggleNavBtn, unlockPageScroll]);

  const jumpTo = (sectionName) => {
    pinnedSectionRef.current = sectionName;
    pinStartedAtRef.current = performance.now();
    setNavItem(sectionName);
    syncAfterPinRef.current();

    const body = document.body;
    const wasLocked = body.classList.contains("no-scroll");
    // Closing the menu puts the page back before the section scroll.
    // The effect cleanup would otherwise restore the old position and
    // cancel the navigation, and a scroll while the lock is on is ignored.
    restoreScrollRef.current = false;
    if (wasLocked) {
      body.classList.remove("no-scroll");
      body.style.removeProperty("--nav-scroll-top");
      scrollToInstant(lockedScrollYRef.current);
    }
    setToggleNavBtn(false);
    scrollToSection(sectionName);
  };

  return (
    <>
      <button
        type="button"
        className={`nav__scrim${toggleNavBtn ? " is-visible" : ""}`}
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setToggleNavBtn(false)}
      />
      <header
        className={`header${scrolled ? " header--scrolled" : ""}`}
        id="home"
      >
        <div className="header__inner">
          <a className="header__brand" href={LINKS.HOME} rel="home">
            <img
              className="header__avatar"
              src={avatar}
              width="48"
              height="48"
              alt="Muhammad Waqar Shahid display pic"
            />
            <span className="header__name" data-testid="myname">
              <span>{PERSONAL.NAME}</span>
              <span className="header__verification" aria-hidden="true">
                <svg
                  className="icon icon--verified"
                  version="1.1"
                  viewBox="0,0,24,24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" />
                </svg>
              </span>
            </span>
          </a>

          <div className="header__nav">
            <nav
              className={`nav ${toggleNavBtn ? "nav--open" : ""}`}
              aria-label="Primary"
            >
              <div className="nav__content">
                <ul className="nav__menu" id="nav-menu">
                  {navItems.map((item) => {
                    return (
                      <li
                        className={`nav__item ${
                          item.path === navItem ? "nav__item--active" : ""
                        }`}
                        key={item.name}
                      >
                        <a
                          className="nav__link"
                          href={`#${item.path}`}
                          aria-current={
                            item.path === navItem ? "page" : undefined
                          }
                          onClick={(event) => {
                            event.preventDefault();
                            jumpTo(item.path);
                          }}
                        >
                          <span className="nav__num" aria-hidden="true">
                            {item.id}
                          </span>
                          {item.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <button
                type="button"
                className="iconbtn nav__togglebtn"
                aria-expanded={toggleNavBtn}
                aria-controls="nav-menu"
                aria-label={toggleNavBtn ? "Close menu" : "Open menu"}
                onClick={() => {
                  setToggleNavBtn((open) => {
                    const next = !open;
                    if (next) setOpenTheme(false);
                    return next;
                  });
                }}
              >
                <span className="menuicon">
                  <span className="menuicon__bar"></span>
                  <span className="menuicon__bar"></span>
                  <span className="menuicon__bar"></span>
                  <span className="menuicon__bar"></span>
                </span>
              </button>
            </nav>
            <button
              type="button"
              className="iconbtn header__themebtn"
              aria-expanded={openTheme}
              aria-controls="theme-menu"
              onClick={() => {
                setToggleNavBtn(false);
                setOpenTheme(!openTheme);
              }}
            >
              <span className="sr-only">toggle theme panel</span>
              <svg
                className="icon icon--theme"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                role="img"
                aria-hidden="true"
              >
                <path d="M18 4V3c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V6h1v4H9v11c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-9h8V4h-3z" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
