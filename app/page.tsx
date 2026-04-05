import Hero from '../components/Hero.jsx';
import Countdown from '../components/Countdown.jsx';
import Story from '../components/Story.jsx';
import EventDetails from '../components/EventDetails.jsx';
import Gallery from '../components/Gallery.jsx';
import RsvpSection from '../components/RsvpSection.jsx';

export default function Home() {
  return (
    <main>
      <Hero />
      <Countdown />
      <Story />
      <EventDetails />
      <Gallery />
      <RsvpSection />
    </main>
  );
}
