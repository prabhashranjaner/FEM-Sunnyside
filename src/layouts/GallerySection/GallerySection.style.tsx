import styled from "styled-components";
import media from "../../styles/media";

export const GalleryGridStyle = styled.section`
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  ${media.tablet} {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const GalleryImageStyle = styled.div`
  width: 100%;
  height: 300px;

  ${media.tablet} {
    height: 500px;
  }
`;
