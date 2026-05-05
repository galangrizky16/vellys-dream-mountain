import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProfileCards from "@/components/ProfileCards";
import PhotoGallery from "@/components/PhotoGallery";
import SmileSection from "@/components/SmileSection";
import DreamMountain from "@/components/DreamMountain";
import MemeGallery from "@/components/MemeGallery";
import FinalQuote from "@/components/FinalQuote";
import MusicPlayer from "@/components/MusicPlayer";
import CuteFinishingTouches from "@/components/CuteFinishingTouches";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProfileCards />
        <PhotoGallery />
        <SmileSection />
        <DreamMountain />
        <MemeGallery />
        <FinalQuote />
      </main>
      <MusicPlayer />
      <CuteFinishingTouches />
    </>
  );
}
