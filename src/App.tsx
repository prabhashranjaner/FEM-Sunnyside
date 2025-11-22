import styled from "styled-components";
import {
  Footer,
  GallerySection,
  GraphicSection,
  Header,
  HeroSection,
  PhotographySection,
  StandoutSection,
  TestimonialSection,
  TransformSection,
} from "./layouts";
import GlobalStyle from "./styles/GlobalStyle";
import media from "./styles/media";

const HeroImage = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 100vh;
  background-image: url("/images/mobile/image-header.jpg");
  background-repeat: no-repeat;
  background-size: cover;
  z-index: -2;

  ${media.tablet} {
    background-image: url("/images/desktop/image-header.jpg");
    background-position: center;
  }
`;

const SectionWrapper = styled.div`
  ${media.tablet} {
    display: flex;
  }
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <HeroImage />
      <HeroSection />
      <TransformSection />
      <StandoutSection />
      <SectionWrapper>
        <GraphicSection />
        <PhotographySection />
      </SectionWrapper>
      <TestimonialSection />
      <GallerySection />
      <Footer />
    </>
  );
}

export default App;
