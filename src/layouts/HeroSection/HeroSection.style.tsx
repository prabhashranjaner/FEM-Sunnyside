import styled, { keyframes } from "styled-components";
import media from "../../styles/media";

const arrowAnimation = keyframes`
 0% { height: 18rem; }
 80% { height: 22rem; }
 100% { height: 20rem;  }
`;

export const SectionStyle = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rem;
  z-index: 10;
  height: calc(100vh - var(--height-header));
`;

export const HeadingStyle = styled.h1`
  text-transform: uppercase;
  font-size: 5.5rem;
  font-weight: 900;
  letter-spacing: 2px;
  font-family: var(--font-secondary);
  text-align: center;
  color: var(--col-white);
  margin-top: 12rem;

  ${media.tablet} {
    font-size: 7.5rem;
    letter-spacing: 6px;
  }
`;

export const ArrowIconStyle = styled.div`
  position: relative;
  height: 20rem;
  width: 6rem;
  animation: ${arrowAnimation} 2s alternate infinite;
`;
