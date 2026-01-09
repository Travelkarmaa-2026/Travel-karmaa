import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OurClients } from './components/OurClients';
import { TrustedService } from './components/TrustedService';
import { Services } from './components/Services';
import { ExploreIndia } from './components/ExploreIndia';
import { Fleet } from './components/Fleet';
import { AllFleet } from './components/AllFleet';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Cities } from './components/Cities';
import { AllServices } from './components/AllServices';
import { BookingDialog } from './components/BookingDialog';
import { BookingFormModal } from './components/BookingFormModal';
import { FAQ } from './components/FAQ';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { Testimonials } from './components/Testimonials';
import { Career } from './components/Career';
import { Toaster } from 'sonner@2.0.3';
import { CorporateCarHire } from './components/services/CorporateCarHire';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Sitemap } from './components/Sitemap';
import { CityDetail } from './components/CityDetail';
import { GetInTouch } from './components/GetInTouch';
import { EmployeeTransportation } from './components/services/EmployeeTransportation';
import { EventTransportation } from './components/services/EventTransportation';
import { ConferencesDelegations } from './components/services/ConferencesDelegations';
import { HotelTravelDesk } from './components/services/HotelTravelDesk';
import { LongTermLease } from './components/services/LongTermLease';
import { LeisureCarHire } from './components/services/LeisureCarHire';
import { PointToPointRental } from './components/services/PointToPointRental';
// Fleet vehicles - SEDAN
import { MarutiDezire } from './components/fleet/MarutiDezire';
import { HyundaiAccent } from './components/fleet/HyundaiAccent';
import { HyundaiAura } from './components/fleet/HyundaiAura';
import { HyundaiVerna } from './components/fleet/HyundaiVerna';
import { HondaAmaze } from './components/fleet/HondaAmaze';
import { HondaCity } from './components/fleet/HondaCity';
import { MarutiCiaz } from './components/fleet/MarutiCiaz';
import { HyundaiElantra } from './components/fleet/HyundaiElantra';
import { SkodaSlavia } from './components/fleet/SkodaSlavia';
import { SkodaOctavia } from './components/fleet/SkodaOctavia';
import { VolkswagenVirtus } from './components/fleet/VolkswagenVirtus';
import { ToyotaYaris } from './components/fleet/ToyotaYaris';
import { ToyotaCorollaAltis } from './components/fleet/ToyotaCorollaAltis';
import { ToyotaCamry } from './components/fleet/ToyotaCamry';
import { TataTiago } from './components/fleet/TataTiago';
// Fleet vehicles - MUV/MPV
import { MarutiErtiga } from './components/fleet/MarutiErtiga';
import { MarutiXL6 } from './components/fleet/MarutiXL6';
import { ToyotaRumion } from './components/fleet/ToyotaRumion';
import { KiaCarens } from './components/fleet/KiaCarens';
import { ToyotaInnovaCrysta } from './components/fleet/ToyotaInnovaCrysta';
import { ToyotaInnovaHycross } from './components/fleet/ToyotaInnovaHycross';
import { KiaCarnival } from './components/fleet/KiaCarnival';
import { MarutiInvicto } from './components/fleet/MarutiInvicto';
import { ToyotaVellfire } from './components/fleet/ToyotaVellfire';
// Fleet vehicles - SUV
import { TataNexon } from './components/fleet/TataNexon';
import { MarutiBrezza } from './components/fleet/MarutiBrezza';
import { HyundaiVenue } from './components/fleet/HyundaiVenue';
import { KiaSonet } from './components/fleet/KiaSonet';
import { RenaultTriber } from './components/fleet/RenaultTriber';
import { HondaElevate } from './components/fleet/HondaElevate';
import { ToyotaHyryder } from './components/fleet/ToyotaHyryder';
import { HyundaiCreta } from './components/fleet/HyundaiCreta';
import { KiaSeltos } from './components/fleet/KiaSeltos';
import { MGAstor } from './components/fleet/MGAstor';
import { SkodaKodiaq } from './components/fleet/SkodaKodiaq';
import { MarutiGrandVitara } from './components/fleet/MarutiGrandVitara';
import { ToyotaFortuner } from './components/fleet/ToyotaFortuner';
import { MGGloster } from './components/fleet/MGGloster';
import { AudiQ5 } from './components/fleet/AudiQ5';
import { BMWX3 } from './components/fleet/BMWX3';
import { MercedesBenzGLC } from './components/fleet/MercedesBenzGLC';
import { AudiQ7 } from './components/fleet/AudiQ7';
import { AudiQ8 } from './components/fleet/AudiQ8';
import { BMWX5 } from './components/fleet/BMWX5';
import { BMWX7 } from './components/fleet/BMWX7';
import { MercedesBenzGLS } from './components/fleet/MercedesBenzGLS';
// Fleet vehicles - VAN
import { MarutiErtiga as MarutiErtigaVan } from './components/fleet/MarutiErtiga';
import { ForceTempoTraveller } from './components/fleet/ForceTempoTraveller';
import { ForceTravellerCommuter } from './components/fleet/ForceTravellerCommuter';
import { ForceUrbania } from './components/fleet/ForceUrbania';
import { ToyotaHiAce } from './components/fleet/ToyotaHiAce';
import { MercedesVClass } from './components/fleet/MercedesVClass';
import { ToyotaCommuter } from './components/fleet/ToyotaCommuter';
import { MercedesSprinter } from './components/fleet/MercedesSprinter';
import { ToyotaCoasterVIP } from './components/fleet/ToyotaCoasterVIP';
import { VolkswagenCrafter } from './components/fleet/VolkswagenCrafter';
import { IsuzuPremiumCustomized } from './components/fleet/IsuzuPremiumCustomized';
import { TataWinger } from './components/fleet/TataWinger';
// Fleet vehicles - COACH
import { AshokLeylandDost } from './components/fleet/AshokLeylandDost';
import { SwarajMazdaSamrat } from './components/fleet/SwarajMazdaSamrat';
import { TataMagna } from './components/fleet/TataMagna';
import { AshokLeyland1620 } from './components/fleet/AshokLeyland1620';
import { AshokLeylandLynx } from './components/fleet/AshokLeylandLynx';
import { EicherSkyline3540 } from './components/fleet/EicherSkyline3540';
import { TataStarBusStaff } from './components/fleet/TataStarBusStaff';
import { AshokLeylandOysterStaff } from './components/fleet/AshokLeylandOysterStaff';
import { EicherSkylineStaff } from './components/fleet/EicherSkylineStaff';
import { SMLIsuzuStaff } from './components/fleet/SMLIsuzuStaff';
import { TataStarBus } from './components/fleet/TataStarBus';
import { TataLPO } from './components/fleet/TataLPO';
import { AshokLeylandViking } from './components/fleet/AshokLeylandViking';
import { EicherSkylinePro } from './components/fleet/EicherSkylinePro';
import { ScaniaMetrolink } from './components/fleet/ScaniaMetrolink';
import { Volvo9400 } from './components/fleet/Volvo9400';
import { AshokLeylandLuxury } from './components/fleet/AshokLeylandLuxury';
import { VolvoLuxuryCustomized } from './components/fleet/VolvoLuxuryCustomized';
import { ScaniaCustomizedLuxury } from './components/fleet/ScaniaCustomizedLuxury';
import { MercedesBenzExecutiveLounge } from './components/fleet/MercedesBenzExecutiveLounge';
import { ScaniaMultiAxle } from './components/fleet/ScaniaMultiAxle';
import { Volvo9400MultiAxle } from './components/fleet/Volvo9400MultiAxle';
import { MercedesBenzMultiAxle } from './components/fleet/MercedesBenzMultiAxle';
// Luxury Sedans
import { MercedesCClass } from './components/fleet/MercedesCClass';
import { AudiA4 } from './components/fleet/AudiA4';
import { BMW3Series } from './components/fleet/BMW3Series';
import { MercedesEClass } from './components/fleet/MercedesEClass';
import { AudiA6 } from './components/fleet/AudiA6';
import { BMW5Series } from './components/fleet/BMW5Series';
import { MercedesSClass } from './components/fleet/MercedesSClass';
import { AudiA8 } from './components/fleet/AudiA8';
import { BMW7Series } from './components/fleet/BMW7Series';
import { LexusLS } from './components/fleet/LexusLS';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(false);
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string>('');

  useEffect(() => {
    // Smooth transition between sections
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
    
    return () => clearTimeout(timer);
  }, [activeSection]);

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return (
          <>
            <Hero />
            <OurClients />
            <TrustedService />
            <Services setActiveSection={setActiveSection} />
            <ExploreIndia setActiveSection={setActiveSection} onSelectCity={(city) => {
              setSelectedCity(city);
              setActiveSection('city-detail');
            }} onBookNow={() => setIsBookingDialogOpen(true)} />
            <Fleet onBookNow={() => setIsBookingDialogOpen(true)} setActiveSection={setActiveSection} />
            <Testimonials />
            <GetInTouch onBookNow={() => setIsBookingDialogOpen(true)} />
          </>
        );
      case 'about':
        return <About />;
      case 'services':
        return <Services setActiveSection={setActiveSection} />;
      case 'all-services':
        return <AllServices setActiveSection={setActiveSection} />;
      case 'fleet':
        return <Fleet onBookNow={() => setIsBookingDialogOpen(true)} setActiveSection={setActiveSection} showAll={true} />;
      case 'all-fleet':
        return <AllFleet onBookNow={() => setIsBookingDialogOpen(true)} setActiveSection={setActiveSection} />;
      case 'all-fleet-sedan':
        return <AllFleet onBookNow={() => setIsBookingDialogOpen(true)} setActiveSection={setActiveSection} initialCategory="sedan" />;
      case 'all-fleet-muvmpv':
        return <AllFleet onBookNow={() => setIsBookingDialogOpen(true)} setActiveSection={setActiveSection} initialCategory="muvmpv" />;
      case 'all-fleet-suv':
        return <AllFleet onBookNow={() => setIsBookingDialogOpen(true)} setActiveSection={setActiveSection} initialCategory="suv" />;
      case 'all-fleet-van':
        return <AllFleet onBookNow={() => setIsBookingDialogOpen(true)} setActiveSection={setActiveSection} initialCategory="van" />;
      case 'all-fleet-coach':
        return <AllFleet onBookNow={() => setIsBookingDialogOpen(true)} setActiveSection={setActiveSection} initialCategory="coach" />;
      case 'cities':
        return <Cities onBookNow={() => setIsBookingDialogOpen(true)} onSelectCity={(city) => {
          setSelectedCity(city);
          setActiveSection('city-detail');
        }} />;
      case 'blog':
        return <FAQ />;
      case 'contact':
        return <Contact />;
      case 'service-corporate':
        return <CorporateCarHire setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'service-employee':
        return <EmployeeTransportation setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'service-event':
        return <EventTransportation setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'service-conference':
        return <ConferencesDelegations setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'service-hotel':
        return <HotelTravelDesk setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'service-lease':
        return <LongTermLease setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'service-leisure':
        return <LeisureCarHire setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'service-point':
        return <PointToPointRental setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'city-detail':
        return <CityDetail city={selectedCity} setActiveSection={setActiveSection} />;
      case 'career':
        return <Career onBack={() => setActiveSection('home')} />;
      case 'privacy-policy':
        return <PrivacyPolicy onBack={() => setActiveSection('home')} />;
      case 'terms-of-service':
        return <TermsOfService onBack={() => setActiveSection('home')} />;
      case 'sitemap':
        return <Sitemap setActiveSection={setActiveSection} />;
      // Fleet - SEDAN
      case 'fleet-maruti-dezire':
        return <MarutiDezire setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-hyundai-accent':
        return <HyundaiAccent setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-hyundai-aura':
        return <HyundaiAura setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-hyundai-verna':
        return <HyundaiVerna setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-honda-amaze':
        return <HondaAmaze setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-honda-city':
        return <HondaCity setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-maruti-ciaz':
        return <MarutiCiaz setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-hyundai-elantra':
        return <HyundaiElantra setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-skoda-slavia':
        return <SkodaSlavia setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-skoda-octavia':
        return <SkodaOctavia setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-volkswagen-virtus':
        return <VolkswagenVirtus setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-yaris':
        return <ToyotaYaris setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-corolla-altis':
        return <ToyotaCorollaAltis setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-camry':
        return <ToyotaCamry setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-tata-tiago':
        return <TataTiago setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      // Fleet - MUV/MPV
      case 'fleet-maruti-ertiga':
        return <MarutiErtiga setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-maruti-xl6':
        return <MarutiXL6 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-rumion':
        return <ToyotaRumion setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-kia-carens':
        return <KiaCarens setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-innova-crysta':
        return <ToyotaInnovaCrysta setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-innova-hycross':
        return <ToyotaInnovaHycross setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-kia-carnival':
        return <KiaCarnival setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-maruti-invicto':
        return <MarutiInvicto setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-vellfire':
        return <ToyotaVellfire setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      // Fleet - SUV
      case 'fleet-tata-nexon':
        return <TataNexon setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-maruti-brezza':
        return <MarutiBrezza setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-hyundai-venue':
        return <HyundaiVenue setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-kia-sonet':
        return <KiaSonet setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-renault-triber':
        return <RenaultTriber setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-honda-elevate':
        return <HondaElevate setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-hyryder':
        return <ToyotaHyryder setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-hyundai-creta':
        return <HyundaiCreta setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-kia-seltos':
        return <KiaSeltos setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mg-astor':
        return <MGAstor setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-skoda-kodiaq':
        return <SkodaKodiaq setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-maruti-grand-vitara':
        return <MarutiGrandVitara setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-fortuner':
        return <ToyotaFortuner setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mg-gloster':
        return <MGGloster setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-audi-q5':
        return <AudiQ5 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-bmw-x3':
        return <BMWX3 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mercedes-benz-glc':
        return <MercedesBenzGLC setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-audi-q7':
        return <AudiQ7 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-audi-q8':
        return <AudiQ8 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-bmw-x5':
        return <BMWX5 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-bmw-x7':
        return <BMWX7 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mercedes-benz-gls':
        return <MercedesBenzGLS setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      // Fleet - VAN
      case 'fleet-force-tempo-traveller':
        return <ForceTempoTraveller setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-force-traveller-commuter':
        return <ForceTravellerCommuter setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-force-urbania':
        return <ForceUrbania setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-hiace':
        return <ToyotaHiAce setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mercedes-v-class':
        return <MercedesVClass setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-commuter':
        return <ToyotaCommuter setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mercedes-sprinter':
        return <MercedesSprinter setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-toyota-coaster-vip':
        return <ToyotaCoasterVIP setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-volkswagen-crafter':
        return <VolkswagenCrafter setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-isuzu-premium-customized':
        return <IsuzuPremiumCustomized setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-tata-winger':
        return <TataWinger setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      // Fleet - COACH
      case 'fleet-ashok-leyland-dost':
        return <AshokLeylandDost setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-swaraj-mazda-samrat':
        return <SwarajMazdaSamrat setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-tata-magna':
        return <TataMagna setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-ashok-leyland-1620':
        return <AshokLeyland1620 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-ashok-leyland-lynx':
        return <AshokLeylandLynx setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-eicher-skyline-3540':
        return <EicherSkyline3540 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-tata-starbus-staff':
        return <TataStarBusStaff setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-ashok-leyland-oyster-staff':
        return <AshokLeylandOysterStaff setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-eicher-skyline-staff':
        return <EicherSkylineStaff setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-sml-isuzu-staff':
        return <SMLIsuzuStaff setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-tata-starbus':
        return <TataStarBus setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-tata-lpo':
        return <TataLPO setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-ashok-leyland-viking':
        return <AshokLeylandViking setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-eicher-skyline-pro':
        return <EicherSkylinePro setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-scania-metrolink':
        return <ScaniaMetrolink setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-volvo-9400':
        return <Volvo9400 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-ashok-leyland-luxury':
        return <AshokLeylandLuxury setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-volvo-luxury-customized':
        return <VolvoLuxuryCustomized setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-scania-customized-luxury':
        return <ScaniaCustomizedLuxury setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mercedes-benz-executive-lounge':
        return <MercedesBenzExecutiveLounge setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-scania-multi-axle':
        return <ScaniaMultiAxle setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-volvo-9400-multi-axle':
        return <Volvo9400MultiAxle setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mercedes-benz-multi-axle':
        return <MercedesBenzMultiAxle setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      // Luxury Sedans
      case 'fleet-mercedes-c-class':
        return <MercedesCClass setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-audi-a4':
        return <AudiA4 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-bmw-3-series':
        return <BMW3Series setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mercedes-e-class':
        return <MercedesEClass setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-audi-a6':
        return <AudiA6 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-bmw-5-series':
        return <BMW5Series setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-mercedes-s-class':
        return <MercedesSClass setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-audi-a8':
        return <AudiA8 setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-bmw-7-series':
        return <BMW7Series setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      case 'fleet-lexus-ls':
        return <LexusLS setActiveSection={setActiveSection} onBookNow={() => setIsBookingDialogOpen(true)} />;
      default:
        return (
          <>
            <Hero />
            <OurClients />
            <TrustedService />
            <Services setActiveSection={setActiveSection} />
            <ExploreIndia setActiveSection={setActiveSection} onSelectCity={(city) => {
              setSelectedCity(city);
              setActiveSection('city-detail');
            }} />
            <Fleet onBookNow={() => setIsBookingDialogOpen(true)} setActiveSection={setActiveSection} />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-center" richColors closeButton />
      <div className="mx-auto overflow-hidden">
        <Header 
          activeSection={activeSection} 
          setActiveSection={setActiveSection}
          onBookNow={() => setIsBookingDialogOpen(true)}
        />
        <main className={`transition-opacity duration-300 ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
          {renderSection()}
        </main>
        <Footer setActiveSection={setActiveSection} />
      </div>
      <BookingDialog 
        isOpen={isBookingDialogOpen} 
        onClose={() => setIsBookingDialogOpen(false)} 
      />
      <BookingFormModal 
        isOpen={isBookingDialogOpen} 
        onClose={() => setIsBookingDialogOpen(false)} 
      />
      <WhatsAppButton />
    </div>
  );
}