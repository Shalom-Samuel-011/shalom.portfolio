import Header from "./components/Header";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SpotlightCursor from "./components/SpotlightCursor";

export default function App() {
    return (
        <div className="isolate min-h-screen w-full bg-ink text-cream font-sans selection:bg-cream selection:text-ink overflow-x-hidden">
            <SpotlightCursor />
            {/* Background Grid Pattern */}
            <div className="fixed inset-0 z-0 bg-[linear-gradient(to_right,#73766a12_1px,transparent_1px),linear-gradient(to_bottom,#73766a12_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            <Header />

            <main className="w-full px-4 sm:px-8 md:px-16 lg:px-24 relative z-10">
                <Hero />
                <TechStack />
                <Projects />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}
