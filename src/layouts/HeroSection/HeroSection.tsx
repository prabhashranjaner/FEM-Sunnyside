import {
  ArrowIconStyle,
  HeadingStyle,
  SectionStyle,
} from "./HeroSection.style";

const HeroSection = () => {
  return (
    <SectionStyle>
      <HeadingStyle>We are creatives</HeadingStyle>
      <ArrowIconStyle>
        <img src="/images/icon-arrow-down.svg" alt="arrow-down" />
      </ArrowIconStyle>
    </SectionStyle>
  );
};

export default HeroSection;
