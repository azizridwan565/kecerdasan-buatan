import BusinessAccordion from "@/components/parts/BusinessAccordion";
import { Section, SectionHeading } from "@/components/parts/Section";
import { businessLines } from "@/data/business";

export default function Business() {
  return (
    <Section id="bisnis">
      <SectionHeading sectionId="bisnis" eyebrow="Lini Bisnis" title="Empat pilar operasi yang saling menopang." />
      <BusinessAccordion items={businessLines} />
    </Section>
  );
}
