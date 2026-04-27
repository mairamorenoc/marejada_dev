import { HeroSection } from "../../components/landing/HeroSection";

export function HeroPreview() {
  return (
    <HeroSection
      eyebrow="10ª Edição · Itaipu, Niterói"
      title="Marejada"
      highlightedTitle="Cultural"
      description="Manejada cultural dos Pescadores Artesanais de Itaipu é mais que um evento, é um movimento criado para fortalecer as famílias tradicionais de Itaipu."
      imageSrc="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
      imageAlt="Praia ao pôr do sol"
      primaryButtonLabel="Edições anteriores"
      primaryButtonHref="#edicoes"
      secondaryButtonLabel="Siga-nos!"
      secondaryButtonHref="https://www.instagram.com/marejadaculturalitaipu/"
      infoItems={[
        { icon: "calendar", label: "Data", value: "Em breve" },
        { icon: "clock", label: "Programação", value: "Em breve" },
        { icon: "map", label: "Local", value: "Itaipu, Niterói" },
      ]}
    />
  );
}