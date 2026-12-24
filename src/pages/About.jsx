import Seo from "../components/Seo/Seo.jsx";
import PageHero from "../components/PageHero/PageHero.jsx";
import SplitSection from "../components/SplitSection/SplitSection.jsx";
import SectionTitle from "../components/SectionTitle/SectionTitle.jsx";
import FeatureCard from "../components/FeatureCard/FeatureCard.jsx";
import CTASection from "../components/CTASection/CTASection.jsx";
import Icon from "../components/Icon/Icon.jsx";
import Button from "../components/Button/Button.jsx";
import aboutConfig from "../config/aboutConfig.js";
import siteConfig from "../config/siteConfig.js";
import { assetUrl } from "../utils/helpers.js";
import "./About.css";

function About() {
  const { hero, intro, story, director, credentials, mission, vision, values, cta } = aboutConfig;

  return (
    <>
      <Seo page="about" />
      <PageHero {...hero} />

      <section className="section">
        <div className="container">
          <SplitSection image={intro.image} imageAlt={intro.imageAlt} reverse>
            <span className="eyebrow">{intro.eyebrow}</span>
            <h2>{intro.title}</h2>
            {intro.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </SplitSection>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container about-story">
          <div>
            <span className="eyebrow">{story.eyebrow}</span>
            <h2>{story.title}</h2>
          </div>
          <div className="about-story__text reveal">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-leadership">
          <div
            className={`about-leadership__portrait ${director.image ? "" : "about-leadership__portrait--placeholder"} reveal`}
            role={director.image ? undefined : "img"}
            aria-label={director.image ? undefined : "Placeholder for director portrait"}
          >
            {director.image ? (
              <img src={assetUrl(director.image)} alt={director.imageAlt || director.name} loading="lazy" decoding="async" />
            ) : (
              <div className="about-leadership__portrait-placeholder">
                <span className="about-leadership__portrait-icon">
                  <Icon name="users" />
                </span>
                <span>Director portrait</span>
              </div>
            )}
          </div>
          <div className="about-leadership__content reveal">
            <span className="eyebrow">{director.eyebrow}</span>
            <h2>{director.title}</h2>
            <p className="about-leadership__intro">{director.intro}</p>
            <div className="about-leadership__identity">
              <h3>{director.name}</h3>
              <p>{director.designation}</p>
            </div>
            <p className="about-leadership__bio">{director.bio}</p>
            <div className="about-leadership__actions">
              <Button href={`mailto:${siteConfig.email}`} variant="outline" icon="email">
                Email Innoventure
              </Button>
            </div>
          </div>
        </div>
      </section>

      {credentials.visible && (
        <section className="section section--alt">
          <div className="container">
            <SectionTitle
              eyebrow={credentials.eyebrow}
              title={credentials.title}
              subtitle={credentials.subtitle}
            />
            <div className="grid grid--3 about-credentials__certificates">
              {credentials.certificates.map((certificate) => (
                <article className="about-certificate reveal" key={certificate.title}>
                  <a
                    className="about-certificate__preview"
                    href={assetUrl(certificate.image)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${certificate.title} in a new tab`}
                  >
                    <img
                      src={assetUrl(certificate.image)}
                      alt={certificate.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <div className="about-certificate__body">
                    <h3>{certificate.title}</h3>
                    <p>{certificate.issuer}</p>
                    <a href={assetUrl(certificate.image)} target="_blank" rel="noopener noreferrer">
                      View certificate
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <h3 className="about-credentials__group-title">Company registrations</h3>
            <div className="grid grid--2">
              {credentials.registrations.map((item) => (
                <FeatureCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container grid grid--2">
          {[mission, vision].map((item) => (
            <article className="about-card reveal" key={item.title}>
              <span className="about-card__icon">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle eyebrow={values.eyebrow} title={values.title} />
          <div className="grid grid--4">
            {values.items.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection data={cta} />
    </>
  );
}

export default About;
