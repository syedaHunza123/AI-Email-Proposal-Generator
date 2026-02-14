import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';

const LandingPage = ({ user, logout }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar user={user} logout={logout} />
            <main className="flex-grow">
                <Hero />
                <Features />
                <Pricing />
            </main>
            <Footer />
        </div>
    );
};

export default LandingPage;
