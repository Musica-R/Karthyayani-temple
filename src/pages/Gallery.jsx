import PageHero from '../components/PageHero.jsx';
import { Band, Title } from '../components/Section.jsx';
import Img from '../components/Img.jsx';
import Reveal from '../hooks/Reveal.jsx';
import { useLang } from '../context/LanguageContext.jsx';
import { gallery as photos } from '../data/images.js';
import heroImg from '../assets/about3.png';
import '../styles/gallery.css';
import fes1 from "../assets/fes1.jpeg";
import fes2 from "../assets/fes2.jpeg";
import fes3 from "../assets/fes3.jpeg";
import fes4 from "../assets/fes4.jpeg";
import fes5 from "../assets/fes5.jpeg";
import fes6 from "../assets/fes6.jpeg";
import fes7 from "../assets/fes7.jpeg";
import fes8 from "../assets/fes8.jpeg";
import fes9 from "../assets/fes9.jpeg";
import fes10 from "../assets/fes10.jpeg";
import fes11 from "../assets/fes11.jpeg";
import fes12 from "../assets/fes12.jpeg";

const fesPhotos = [fes1, fes2, fes3, fes4, fes5, fes6, fes7, fes8, fes9, fes10, fes11, fes12];

const ratios = ['r45', 'r11', 'r43', 'r34', 'r11', 'r43']; // varied heights give a masonry look

export default function Gallery() {
  const { t } = useLang();
  const g = t.gallery; const x = t.x; const caps = t.x.gallery.caps;

  return (
    <>
      <PageHero title={g.title} sub={g.sub} image={[heroImg]} />
      <Band tone="light" className="gx">
        <div className="gx-grid">
          {photos.map((src, i) => (
            <Reveal key={i} i={i % 3} className={`gx-item ${ratios[i % ratios.length]}`}>
              <Img src={src} alt={caps[i]} />
            </Reveal>
          ))}
        </div>
        <Reveal as="p" className="credit">{t.x.credit}</Reveal>
      </Band>
      {/* Melshanthi Deepesh Sharma: name and photos only */}
      <Band tone="light" className="fes-gallery">
        <Title>{x.gallery.melName}</Title>
        <div className="fg-grid">
          {fesPhotos.map((src, n) => (
            <Reveal key={n} i={n % 3} className="fg-item">
              <Img src={src} alt={`${x.gallery.melName} ${n + 1}`} />
            </Reveal>
          ))}
        </div>
      </Band>
    </>
  );
}