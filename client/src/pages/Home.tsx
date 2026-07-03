import { useAuth } from "@/_core/hooks/useAuth";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

/**
 * Home Page - Single Page Portfolio
 * 
 * Design Philosophy: Premium Developer Minimalism
 * - Dark theme with blue/cyan accents
 * - Glassmorphism cards with subtle depth
 * - Smooth scroll navigation
 * - Animated rotating text in hero
 * - Professional, recruiter-friendly layout
 */
export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <AchievementsSection />
      <CertificationsSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
