import styled from "styled-components";
import media from "../../styles/media";

export const ImageContainerStyle = styled.div`
  position: relative;
  height: 100%;
  width: 100%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .mobile-img {
    display: block !important;

    ${media.tablet} {
      display: none !important;
    }
  }

  .desktop-img {
    display: none !important;

    ${media.tablet} {
      display: block !important;
    }
  }
`;
