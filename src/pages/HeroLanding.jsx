import HeroPortrait from '../components/hero/HeroPortrait';
import HeroContent from '../components/hero/HeroContent';

export default function HeroLanding({ data }) {
  return (
    <section className="hero-section">
      <div className="hero-inner">
        <HeroPortrait
          realPhoto="/athulsmenon.jpg"
          animePhoto="/athulsmenon-anime.jpg"
        />
        <HeroContent data={data} />
      </div>
    </section>
  );
}
