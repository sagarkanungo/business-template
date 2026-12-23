import Seo from "../components/Seo/Seo.jsx";
import PageHero from "../components/PageHero/PageHero.jsx";
import PartnerGrid from "../components/PartnerGrid/PartnerGrid.jsx";
import CTASection from "../components/CTASection/CTASection.jsx";
import { trustedClients, galleryPage } from "../config/galleryConfig.js";

function Gallery() {
  const { hero, cta } = galleryPage;

  return (
    <>
      <Seo page="gallery" />
      <PageHero {...hero} />

      <section className="section">
        <div className="container">
          <PartnerGrid clients={trustedClients} />
        </div>
      </section>

      <CTASection data={cta} />
    </>
  );
}

export default Gallery;
