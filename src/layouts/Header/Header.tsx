import { useState } from "react";
import {
  HamburgerMenuStyle,
  HeaderElStyle,
  HeaderWrapperStyle,
  LogoStyle,
  NavigationStyle,
} from "./Header.style";

const Header = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [background, setBackground] = useState(false);

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      const scrollY = window.pageYOffset;
      if (scrollY > 850) {
        setBackground(true);
      } else {
        setBackground(false);
      }
    });
  }

  return (
    <HeaderElStyle className={background ? "active" : ""}>
      <HeaderWrapperStyle>
        <div>
          <LogoStyle>
            <img src="/images/logo.svg" alt="logo" />
          </LogoStyle>
        </div>

        <div className="right-side">
          <HamburgerMenuStyle
            className={isMenuActive ? "active" : ""}
            onClick={() => setIsMenuActive((prev) => !prev)}
          >
            <span />
          </HamburgerMenuStyle>

          <NavigationStyle className={isMenuActive ? "active" : ""}>
            <ul>
              <li>
                <a href="/">About</a>
              </li>
              <li>
                <a href="/">Services</a>
              </li>
              <li>
                <a href="/">Projects</a>
              </li>
              <li>
                <a href="/">Contact</a>
              </li>
            </ul>
          </NavigationStyle>
        </div>
      </HeaderWrapperStyle>
    </HeaderElStyle>
  );
};

export default Header;
