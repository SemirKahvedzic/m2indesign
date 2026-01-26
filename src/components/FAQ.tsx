import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import FadeInView from "./FadeInView";

const faqs = [
  {
    question: "What services do you offer?",
    answer: "I offer comprehensive interior design services including space planning, concept development, 3D visualization, material selection, furniture sourcing, and project management for residential, commercial, and hospitality spaces."
  },
  {
    question: "What is your design process?",
    answer: "My design process begins with an initial consultation to understand your vision and requirements. This is followed by concept development, 3D visualizations, material and furniture selection, and finally, project implementation with regular progress updates."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary depending on scope and complexity. A single room design typically takes 4-6 weeks, while full apartment or commercial projects can take 2-4 months from concept to completion."
  },
  {
    question: "Do you work with clients outside of Sarajevo?",
    answer: "Yes, I work with clients throughout Bosnia and Herzegovina and can also collaborate remotely with international clients for design consultations and project planning."
  },
  {
    question: "What is included in the initial consultation?",
    answer: "The initial consultation includes a site visit (or virtual meeting), discussion of your needs and style preferences, preliminary ideas, and an overview of the project scope, timeline, and budget considerations."
  },
  {
    question: "Can you work within my budget?",
    answer: "Absolutely. I work with various budgets and can tailor solutions to meet your financial requirements while maintaining design quality. Transparent communication about budget expectations is part of my process."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="relative section-padding bg-secondary/30" aria-labelledby="faq-heading">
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
