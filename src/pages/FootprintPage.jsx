import FootprintExperience from '../components/FootprintExperience';
import { Footer, Navbar } from '../components/Layout';
import { footprintLocations, mapArchiveCountries } from '../data/siteData';

export default function FootprintPage() {
  return (
    <div className="page">
      <Navbar />
      <main className="main page-padding">
        <FootprintExperience
          footprintLocations={footprintLocations}
          mapArchiveCountries={mapArchiveCountries}
        />
      </main>
      <Footer />
    </div>
  );
}
