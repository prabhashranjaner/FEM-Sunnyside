import Testimonial from "../../components/Testimonial/Testimonial";
import { GridStyle, SectionStyle } from "./TestimonialSection.style";

const dataArr: DataType[] = [
  {
    image: "emily",
    content:
      "We put our trust in Sunnyside and they delivered, making sure our needs were met and deadlines were always hit.",
    name: "Emily R.",
    position: "Marketing Director",
  },
  {
    image: "thomas",
    content:
      "Sunnyside's enthusiasm coupled with their keen interest in our brand's success made it a satisfying and enjoyable experience.",
    name: "Thomas S.",
    position: "Cheif Operationg Officer",
  },
  {
    image: "jennie",
    content:
      "Incredible end result! Our sales increased over 400% when we worked with SunnySide. Highly recommended!",
    name: "Jennie F.",
    position: "Business Owner",
  },
];

const TestimonialSection = () => {
  return (
    <SectionStyle>
      <h3>Client testimonials</h3>
      <GridStyle>
        {dataArr.map((data) => (
          <Testimonial key={data.name} data={data} />
        ))}
      </GridStyle>
    </SectionStyle>
  );
};

export default TestimonialSection;

export interface DataType {
  image: string;
  content: string;
  name: string;
  position: string;
}
