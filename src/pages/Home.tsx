import { Hero } from '../components/Hero';
import { VideoShowcase } from '../components/VideoShowcase';
import { AiIntegration } from '../components/AiIntegration';
import { IxcClub } from '../components/IxcClub';
import { Features } from '../components/Features';
import { Products } from '../components/Products';
import { Testimonials } from '../components/Testimonials';
import { News } from '../components/News';
import { BlogSection } from '../components/BlogSection';
import { Team } from '../components/Team';
import { Contact } from '../components/Contact';

export const Home = () => {
  return (
    <>
      <Hero />
      <VideoShowcase />
      <AiIntegration />
      <IxcClub />
      <Products />
      <div className="section-alt">
        <Features />
      </div>
      <Testimonials />
      <div className="section-alt">
        <News />
      </div>
      <BlogSection />
      <Team />
      <div className="section-alt">
        <Contact />
      </div>
    </>
  );
};
