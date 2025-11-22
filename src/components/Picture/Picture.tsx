import { ImageContainerStyle } from "./Picture.style";

const Picture = ({ imageName }: { imageName: string }) => {
  return (
    <ImageContainerStyle>
      <img
        src={`/images/desktop/image-${imageName}.jpg`}
        alt="sunnyside-img"
        className="desktop-img"
      />
      <img
        src={`/images/mobile/image-${imageName}.jpg`}
        alt="sunnyside-img"
        className="mobile-img"
      />
    </ImageContainerStyle>
  );
};

export default Picture;
