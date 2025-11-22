import styled from "styled-components";
import media from "../../styles/media";

export const CardStyle = styled.div`
  text-align: center;
  display: flex;
  gap: 2.4rem;
  flex-direction: column;
  width: 100%;
`;

export const AvatarStyle = styled.div`
  position: relative;
  width: 7rem;
  height: 7rem;
  border-radius: 50%;
  overflow: hidden;
  margin-inline: auto;

  ${media.tablet} {
    width: 12rem;
    height: 12rem;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ContentStyle = styled.p`
  flex: 1;
  margin-inline: auto;
  max-width: 95%;
  font-size: 1.9rem;
  line-height: 1.8;
  color: var(--col-very-dark-grayish-blue);
`;

export const InfoStyle = styled.div`
  .name {
    font-family: var(--font-secondary);
    font-weight: 900;
    font-size: 1.8rem;
    color: var(--coldesaturated-blue);
  }

  .position {
    margin-top: 1rem;
    color: var(--col-grayish-blue);
    font-size: 1.5rem;
  }
`;
