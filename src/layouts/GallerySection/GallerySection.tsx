import Picture from "../../components/Picture/Picture";
import { GalleryGridStyle, GalleryImageStyle } from "./GallerySection.style";

const GallerySection = () => {
  return (
    <GalleryGridStyle>
      <GalleryImageStyle>
        <Picture imageName="gallery-milkbottles" />
      </GalleryImageStyle>
      <GalleryImageStyle>
        <Picture imageName="gallery-orange" />
      </GalleryImageStyle>
      <GalleryImageStyle>
        <Picture imageName="gallery-cone" />
      </GalleryImageStyle>
      <GalleryImageStyle>
        <Picture imageName="gallery-sugar-cubes" />
      </GalleryImageStyle>
    </GalleryGridStyle>
  );
};

export default GallerySection;
