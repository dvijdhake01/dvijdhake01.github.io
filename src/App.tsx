import { ThemeProvider } from './contexts/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Skills } from './components/Skills';
import { HowIBuild } from './components/HowIBuild';
import { About } from './components/About';
import { LifeBeyondCode } from './components/LifeBeyondCode';
import { GitHubSnapshot } from './components/GitHubSnapshot';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GitHubProjects } from './components/GitHubProjects';
import { NotFound } from './components/NotFound';
import { useHashRoute } from './hooks/useHashRoute';

function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <Timeline />
      <GitHubSnapshot />
      <Skills />
      <HowIBuild />
      <About />
      <LifeBeyondCode />
      <Achievements />
      <Contact />
    </>
  );
}

export default function App() {
  const route = useHashRoute();

  return (
    <ThemeProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        {route === 'projects' ? (
          <GitHubProjects />
        ) : route === 'not-found' ? (
          <NotFound />
        ) : (
          <HomePage />
        )}
      </main>
      <Footer />
    </ThemeProvider>
  );
}
