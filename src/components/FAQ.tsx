import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Helmet } from "react-helmet-async";
import FadeInView from "./FadeInView";

const faqs = [
  {
    question: "What types of projects do you specialize in?",
    answer: "I specialize in residential interiors (apartments and private homes), hospitality design (restaurants and cafes), and unique spaces like Montessori playrooms. My portfolio includes projects across Sarajevo and the Bjelašnica region, ranging from cozy apartments to full-scale restaurant renovations."
  },
  {
    question: "What does your design process look like?",
    answer: "Every project starts with understanding your vision through an initial consultation. From there, I develop concepts with mood boards and 3D visualizations, followed by detailed space planning, material selection, and furniture specification. I guide you through each phase until the final implementation."
  },
  {
    question: "Do you provide 3D visualizations?",
    answer: "Yes, 3D visualization is a core part of my service. It allows you to experience your space before any construction begins, making it easier to refine details and ensure the final result matches your expectations."
  },
  {
    question: "How long does a typical project take?",
    answer: "Timelines depend on project scope. A single room or small apartment typically takes 3-4 weeks for the design phase. Larger projects like restaurants or complete apartment renovations may take 4-6 weeks from concept to final design delivery."
  },
  {
    question: "Do you work on projects outside Sarajevo?",
    answer: "Absolutely. While I'm based in Sarajevo, I've completed projects in the Bjelašnica mountain area and work with clients throughout Bosnia and Herzegovina. Remote consultations are also available for clients who aren't local."
  },
  {
    question: "What should I prepare for our first meeting?",
    answer: "It helps to have photos of your space, any inspiration images you've collected, and a general idea of your budget and timeline. Don't worry if you're unsure about style. Discovering what works for you is part of our collaboration."
  }
];

const FAQ = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section id="faq" className="relative section-padding bg-secondary/30" aria-labelledby="faq-heading">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>
      <div className="container-custom max-w-3xl">
        <FadeInView>
          <h2 id="faq-heading" className="text-5xl md:text-6xl font-light text-center mb-12">
            Frequently Asked Questions
          </h2>
        </FadeInView>
        
        <FadeInView delay={100}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                <AccordionTrigger className="text-left text-lg font-light hover:no-underline hover:text-primary py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeInView>
      </div>
    </section>
  );
};

export default FAQ;
