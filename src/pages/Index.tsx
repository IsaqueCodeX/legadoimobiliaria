import { lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SearchBar from "@/components/SearchBar";
import Footer from "@/components/Footer";
import ErrorBoundary from "@/components/ErrorBoundary";

// Lazy load heavy components
const FeaturedProperties = lazy(() => import("@/components/FeaturedProperties"));
const Categories = lazy(() => import("@/components/Categories"));
const ConciergeSection = lazy(() => import("@/components/ConciergeSection"));
const SocialProof = lazy(() => import("@/components/SocialProof"));
const Newsletter = lazy(() => import("@/components/Newsletter"));

// Loading skeleton component
const LoadingSkeleton = () => (
  <div className="w-full h-96 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 animate-pulse" />
);

const Index = () => {
  return (
    <ErrorBoundary>
      <main className="overflow-x-hidden">
        <Navbar />
        <HeroSection />
        <SearchBar />
        <Suspense fallback={<LoadingSkeleton />}>
          <section id="destaques">
            <FeaturedProperties />
          </section>
        </Suspense>
        <Suspense fallback={<LoadingSkeleton />}>
          <section id="categorias">
            <Categories />
          </section>
        </Suspense>
        <Suspense fallback={<LoadingSkeleton />}>
          <section id="concierge">
            <ConciergeSection />
          </section>
        </Suspense>
        <Suspense fallback={<LoadingSkeleton />}>
          <SocialProof />
        </Suspense>
        <Suspense fallback={<LoadingSkeleton />}>
          <Newsletter />
        </Suspense>
        <Footer />
      </main>
    </ErrorBoundary>
  );
};

export default Index;
