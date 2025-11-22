import styled from "styled-components";
import media from "../../styles/media";

export const SectionStyle = styled.section`
  padding: 6.8rem 4rem 8rem;
  width: 90vw;
  margin-inline: auto;
  max-width: 128rem;

  ${media.tablet} {
    padding: 10rem 4rem 12rem;
  }

  h3 {
    text-transform: uppercase;
    color: var(--col-grayish-blue);
    letter-spacing: 5.4px;
    text-align: center;
    font-size: 1.68rem;

    ${media.tablet} {
      font-size: 2.2rem;
    }
  }
`;

export const GridStyle = styled.div`
  display: grid;
  margin-top: 6.6rem;
  gap: 6.6rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
`;
