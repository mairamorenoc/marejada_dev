import { FAQSection } from "../../components/landing/FAQSection";

export function FAQPreview() {
  return (
    <FAQSection
      items={[
        {
          question: "Quando será o evento?",
          answer: "A data oficial será divulgada em breve.",
        },
        {
          question: "Onde acontece?",
          answer: "Na comunidade de Itaipu, em Niterói.",
        },
        {
          question: "O evento é gratuito?",
          answer: "Sim, o evento é aberto ao público.",
        },
      ]}
    />
  );
}