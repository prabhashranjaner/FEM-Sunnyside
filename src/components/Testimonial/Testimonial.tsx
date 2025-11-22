import type { DataType } from "../../layouts/TestimonialSection/TestimonialSection";
import {
  AvatarStyle,
  CardStyle,
  ContentStyle,
  InfoStyle,
} from "./Testimonial.style";

const Testimonial = ({ data }: { data: DataType }) => {
  return (
    <CardStyle>
      <AvatarStyle>
        <img src={`/images/image-${data.image}.jpg`} alt="avatar" />
      </AvatarStyle>
      <ContentStyle>{data.content}</ContentStyle>
      <InfoStyle>
        <p className="name">{data.name}</p>
        <p className="position">{data.position}</p>
      </InfoStyle>
    </CardStyle>
  );
};

export default Testimonial;
