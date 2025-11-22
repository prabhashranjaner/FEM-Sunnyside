import styled from "styled-components";
import media from "../../styles/media";

export const FooterEl = styled.footer`
  background-color: var(--col-footer);
`;

export const FooterWraper = styled.div`
  width: 90vw;
  max-width: 128rem;
  margin-inline: auto;
  padding: 8rem 6rem;
  text-align: center;
`;

export const LogoWrapper = styled.div`
  svg {
    transform: scale(1.5);

    ${media.tablet} {
      transform: scale(2.2);
    }
  }
`;

export const Links = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5rem;
  margin-top: 5rem;

  ${media.tablet} {
    gap: 7rem;
    margin-top: 6rem;
  }

  a {
    font-size: 1.9rem;
    color: var(--col-graphic-design-text);

    ${media.tablet} {
      font-size: 2.4rem;
    }

    &:hover {
      text-decoration: underline;
    }
  }
`;

export const Icons = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 10rem;

  div {
    position: relative;
    height: 4.8rem;
    width: 4.8rem;
    cursor: pointer;

    img {
      transform: scale(0.5);
      transition: all 0.3s;
    }

    &:hover img {
      transform: scale(0.6);
    }
  }
`;
