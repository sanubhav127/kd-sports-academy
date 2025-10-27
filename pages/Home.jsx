import React, { useState, useEffect } from 'react';
import { Star, Phone, MapPin, Mail, Menu, X, Shield, Award, Heart, Smile } from 'lucide-react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

// --- Helper Data ---
const programs = [
    { name: 'Basketball', image: '/basketball.jpg', description: 'Master dribbling, shooting, and teamwork on the court with our intensive basketball camps.', objectPosition: "object-contain" },
    { name: 'Football', image: '/football.jpg', description: 'From quarterback drills to defensive strategies, our football program builds complete players.', objectPosition: "object-contain" },
    { name: 'Roller Skating', image: '/skating1.jpg', description: 'Learn the art of speed and grace with our professional skating and rollerblading classes.', objectPosition: "object-contain" },
    { name: 'Cricket', image: '/cricket3.jpg', description: 'Perfect your batting, bowling, and fielding with elite coaches and state-of-the-art facilities.', objectPosition: "object-contain" },
    { name: 'Athletics', image: '/athletic.jpg', description: 'Unlock your potential in sprinting, jumping, and throwing with our specialized athletics training.', objectPosition: "object-contain" },
];

const testimonials = [
    { name: 'Alex Johnson', parent: "Parent of a U-16 Cricketer", text: "The coaching is top-notch. My son's improvement has been phenomenal since joining. The facilities are excellent and the coaches are true mentors." },
    { name: 'Samantha Lee', athlete: "Soccer Program", text: "A fantastic environment to grow as an athlete. The focus on both skill and sportsmanship is what makes this academy stand out. Highly recommended!" },
];

const branches = [
    { name: "CMS, Gomti Nagar Extension", location: "Sector 6, Gomti Nagar Extension, Shalimar One World Rd, near Ekana Stadium, Township, Lucknow" },
    { name: "CMS, Golf City", location: "Sector C, Pocket 9, Ansal API golf city, Lucknow" },
    { name: "CMS Aliganj", location: "Location not specified" },
    { name: "Kunskapsskolan", location: "Sector-A, Pocket-1, Ansal Sushant Golf City, Shaheed Path Road, Arya Rd, Lucknow" },
    { name: "Holy Public School", location: "School plot, sector 12, Vrindavan Colony, Lucknow" },
    { name: "Lucknow Public School", location: "4b/226, Vrindavan Rd, Phase 2, Sector 4, Vrindavan Colony, Lucknow" },
    { name: "Saint John Vianney", location: "Raibareli Rd, Sector 1, Vrindavan Colony, Lucknow" },
    { name: "Indus International School", location: "Location not specified" },
    { name: "St Clare", location: "Location not specified" },
    { name: "St Francis", location: "Location not specified" },
    { name: "KR International", location: "Sultanpur" },
];

const collage = [
    {
        src: "/skating.jpeg",
        alt: "Young athletes learning to skate",
        title: "Skating Stars in Training",
        gridClasses: "col-span-2 row-span-2 md:col-span-1 md:col-span-2",
        delay: "0.1s",
        objectPosition: "object-cover"
    },
    {
        src: "/happychild.jpeg",
        alt: "Happy kids at the sports academy",
        title: "Fun and Friendship",
        gridClasses: "col-span-2 row-span-2 md:col-span-2 sm:col-span-1",
        delay: "0.2s"
    },
    {
        src: "/cricket.jpeg",
        alt: "Cricket pitch ready for a match",
        title: "The Pitch Awaits",
        gridClasses: "col-span-2 row-span-3 md:col-span-2 md:col-span-1",
        delay: "0.3s",
        objectPosition: "object-center" 
    },
    {
        src: "/cricket2.jpeg",
        alt: "Cricket team lined up on the pitch",
        title: "Ready for the Match",
        gridClasses: "col-span-2 row-span-2 md:col-span-2 md:col-span-1",
        delay: "0.4s",
        objectPosition: "object-center" 
    },
    {
        src: "/smilechild.jpeg",
        alt: "Kids practicing basketball drills",
        title: "Hoops and Dreams",
        gridClasses: "col-span-3 row-span-1 md:col-span-4 sm:col-span-2",
        delay: "0.5s"
    },
    {
        src: "/coach.jpeg",
        alt: "Coaches standing together on the field",
        title: "Our Expert Coaches",
        gridClasses: "col-span-2 row-span-1 md:col-span-2 sm:col-span-1",
        delay: "0.6s"
    },
    {
        src: "/play.jpeg",
        alt: "Children playing in the academy playground",
        title: "Playground Adventures",
        gridClasses: "col-span-2 row-span-1 md:col-span-2 sm:col-span-1",
        delay: "0.7s"
    },
];

  const images = [
    "/cricket.jpeg",
    "/skating.jpeg",
    "/happychild.jpeg",
    "/smilechild.jpeg",
    "/coach.jpeg",
    "/play.jpeg",
    "/academy.jpeg"
  ];

// --- Components ---

// Custom Logo Component inspired by your design
const Logo = () => (
    <svg width="40" height="40" viewBox="0 0 200 200" className="inline-block mr-2">
        {/* Assuming /logo.jpeg is a square image to fit within the SVG viewbox */}
        <image href="/logo.jpeg" x="0" y="0" height="200" width="200" />
    </svg>
);

const Photo = () => {
    return (
        <div className="absolute inset-0 w-full h-full"> {/* Changed to absolute to act as background */}
            <style>
                {`
                    @keyframes fadeIn {
                        from {
                            opacity: 0;
                            transform: translateY(20px) scale(0.98);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0) scale(1);
                        }
                    }
                    .animate-fadeIn {
                        animation: fadeIn 0.8s ease-out forwards;
                    }
                `}
            </style>
            
            <div className="w-full h-full"> {/* Removed max-w-6xl for full background coverage */}
                <div className="grid grid-cols-6 md:grid-cols-4 sm:grid-cols-2 gap-1 auto-rows-[100px] sm:auto-rows-[120px] md:auto-rows-[150px] lg:auto-rows-[200px] h-full"> {/* Adjusted gap and auto-rows for density */}
                    {collage.map((item, index) => (
                        <div
                            key={index}
                            className={`relative overflow-hidden group animate-fadeIn ${item.gridClasses}`}
                            style={{ animationDelay: item.delay }}
                        >
                            <img
                                src={item.src}
                                alt={item.alt}
                                className={`w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 ${item.objectPosition || ''}`}
                            />
                            {/* Darker overlay for better text contrast, subtle title on hover */}
                            <div className="absolute inset-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                            <div className="absolute bottom-0 left-0 w-full p-2 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out text-sm text-center bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100">
                                <h3 className="text-white text-xs font-semibold">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Location = () => {
  return (
    <section className="w-full bg-gray-50 py-20 text-center">
      <div className="text-center mb-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Our Location</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Visit our sports academy at the address below
        </p>
      </div>

      <div className="w-11/12 mx-auto h-[400px] rounded-xl overflow-hidden shadow-lg flex justify-center items-center">
    <iframe 
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14246.098719482681!2d81.00376844905462!3d26.79141738682335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be5e5ed559dc3%3A0xc08ec4f8a32b4cd8!2sCity%20Montessori%20School%20Lucknow!5e0!3m2!1sen!2sin!4v1759670286211!5m2!1sen!2sin" 
    width="80%" 
    height="80%"
    allowfullscreen="" 
    loading="lazy" 
    className="border-0"></iframe>
      </div>
    </section>
  );
};

const AboutPage = () => (
    <div className="bg-white animate-fade-in-up">
        {/* Header Section */}
        <div className="relative bg-gray-800 text-white py-20 md:py-32">
            <div className="relative container mx-auto px-6 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold italic">About KD Sports Academy</h1>
                <p className="text-lg md:text-xl mt-4 text-gray-300">Forging Champions, Building Character</p>
            </div>
        </div>

        {/* Mission Section */}
        <div className="py-20">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div className='ml-10'>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission & Story</h2>
                    <p className="text-gray-600 leading-relaxed mb-4">
                        Founded in 2013, KD Sports Academy was born from a simple yet powerful vision: to create a nurturing space where young talent can flourish. We believe in a holistic approach to athletic development, focusing not only on physical skill but also on mental fortitude, sportsmanship, and academic excellence.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        Our journey began with a small ground and a handful of dedicated students. Today, we are a multi-sport institution that has become a beacon of hope and a hub of athletic achievement in the community.
                    </p>
                </div>
                <div>
                    <img src="/logo.jpeg" className="rounded-xl shadow-2xl w-100 h-100 object-cover ml-40" alt="Logo" />
                </div>
            </div>
        </div>

        {/* Core Values Section */}
        <div className="py-20 bg-gray-50">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-12">Our Core Values</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    <div className="p-6">
                        <div className="inline-block p-4 bg-teal-100 text-teal-500 rounded-full mb-4">
                           <Shield size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Discipline</h3>
                        <p className="text-gray-600">We instill a sense of discipline that empowers our athletes on and off the field.</p>
                    </div>
                    <div className="p-6">
                        <div className="inline-block p-4 bg-yellow-100 text-yellow-500 rounded-full mb-4">
                           <Award size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Excellence</h3>
                        <p className="text-gray-600">We relentlessly pursue excellence in every aspect of our training and coaching.</p>
                    </div>
                    <div className="p-6">
                        <div className="inline-block p-4 bg-red-100 text-red-500 rounded-full mb-4">
                            <Heart size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Passion</h3>
                        <p className="text-gray-600">A deep love for the game is at the heart of everything we do.</p>
                    </div>
                    <div className="p-6">
                        <div className="inline-block p-4 bg-purple-100 text-purple-500 rounded-full mb-4">
                            <Smile size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Fun</h3>
                        <p className="text-gray-600">We believe enjoyment and play are key to long-term success and dedication.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const BranchesSection = () => (
    <div className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-gray-800">Our Academy Locations</h2>
            <p className="text-center text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
                We are proud to partner with leading educational institutions. Find our training programs at these partner locations.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {branches.map((branch, index) => (
                    <div 
                        key={index} 
                        className="bg-gray-50 p-6 rounded-xl shadow-lg border border-transparent hover:border-teal-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in-up"
                        style={{ animationDelay: `${index * 0.05}s` }}
                    >
                        <div className="flex items-start gap-4">
                            <span className="flex-shrink-0 p-3 bg-teal-100 text-teal-600 rounded-full">
                                <MapPin size={24} />
                            </span>
                            <div>
                                <h3 className="text-xl font-bold text-gray-800 mb-1">{branch.name}</h3>
                                <p className="text-gray-600">{branch.location}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const ContactPage = () => (
        <div className="bg-white animate-fade-in-up">
             <div className="relative bg-gray-800 text-white py-20 md:py-32">
                <div className="relative container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold italic">Contact Us</h1>
                    <p className="text-lg md:text-xl mt-4 text-gray-300">We're here to help. Let's connect.</p>
                </div>
            </div>

            <div className="py-20">
                <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Get in Touch</h2>
                            <p className="text-gray-600">Have questions about our programs, facilities, or enrollment process? Feel free to reach out to us. Our team is ready to assist you.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center">
                                <MapPin className="text-teal-500 mr-4" size={24} />
                                <div>
                                    <h3 className="font-bold">Our Location</h3>
                                    <p className="text-gray-600">CMS, Sector C, Ansal API Golf City, Lucknow</p>
                                </div>
                            </div>
                             <div className="flex items-center">
                                <Phone className="text-teal-500 mr-4" size={24} />
                                <div>
                                    <h3 className="font-bold">Phone Number</h3>
                                    <p className="text-gray-600">(+91) 9044133672</p>
                                </div>
                            </div>
                             <div className="flex items-center">
                                <Mail className="text-teal-500 mr-4" size={24} />
                                <div>
                                    <h3 className="font-bold">Email Address</h3>
                                    <p className="text-gray-600">kdsportsacademylucknow@gmail.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
);

const HeroSection = ({ setCurrentPage }) => (
    <div className="relative text-white bg-gray-900 overflow-hidden min-h-[100vh] flex items-center">
        <div className="absolute inset-0">
            <Photo /> {/* Photo component acts as the background */}
            {/* Darker, more prominent overlay to make text readable over the collage */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30 opacity-50"></div>
        </div>
        <div className="relative container mx-auto px-6 py-20 md:py-32 text-center z-10"> {/* z-10 to ensure text is above collage */}
            <h1 className="text-4xl italic md:text-6xl font-extrabold leading-tight tracking-tight mb-4 animate-fade-in-down bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-200">
                Unleash Your Potential
            </h1>
            <p className="text-lg md:text-xl text-green-200 max-w-3xl mx-auto mb-8 animate-fade-in-up">
                World-class training, elite coaches, and state-of-the-art facilities. Your journey to greatness starts at KD Sports Academy.
            </p>
            <div className="flex justify-center gap-4 flex-wrap animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <button 
                    onClick={() => setCurrentPage('programs')}
                    className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-teal-500/30"
                >
                    Explore Programs
                </button>
                <button 
                    onClick={() => setCurrentPage('contact')}
                    className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-lg"
                >
                    Book a Tour
                </button>
            </div>
        </div>
    </div>
);

const ProgramsSection = () => (
    <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Our Premier Programs</h2>
            <p className="text-gray-600 mb-12 max-w-2xl mx-auto">We offer specialized training across multiple sports, designed to nurture talent at every level.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10" style={{ perspective: '1000px' }}>
                {programs.map((program, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 program-card">
                        <img src={program.image} alt={program.name} className="rounded-t-xl w-full h-56 object-cover" />
                        <div className="p-6">
                            <h3 className="text-2xl font-bold mb-3 text-gray-800">{program.name}</h3>
                            <p className="text-gray-600">{program.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const FounderSection = () => (
    <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 ">
            <div className="relative h-[400px] flex flex-col md:flex-row items-center gap-12 bg-gradient-to-tr from-gray-400 to-gray-200 text-black/80 rounded-2xl p-8 md:p-12 shadow-2xl shadow-cyan-500/40 overflow-hidden">
                
                {/* Decorative background quote icon */}
                <svg className="absolute top-0 left-0 w-32 h-32 text-white opacity-10 transform -translate-x-4 -translate-y-4" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                    <path d="M9.333 8.333c0-2.08.833-3.958 2.208-5.333S14.917 1 17 1v4c-1.125 0-2.083.375-2.875.875S12.5 7 12.5 8.333h4.167v12.5H1v-8.333h8.333V8.333zM22.333 8.333c0-2.08.833-3.958 2.208-5.333S27.917 1 30 1v4c-1.125 0-2.083.375-2.875.875S25.5 7 25.5 8.333h4.167v12.5H14v-8.333h8.333V8.333z" />
                </svg>

                <img 
                    src="/cheeya.png" 
                    alt="Academy Founder" 
                    className="w-48 h-48 md:w-60 md:h-60 rounded-full object-cover shadow-xl border-4 border-cyan-200 transform hover:scale-105 transition-transform duration-300 z-10"
                />
                <div className="text-center md:text-left z-10">
                    <h2 className="text-3xl md:text-4xl font-medium mb-4">A Word From Our Founder</h2>
                    <p className="text-black/60 text-lg mb-6 italic leading-relaxed">
                        "We built KD Sports Academy not just to create great athletes, but to forge great individuals. Our mission is to instill discipline, passion, and resilience that extends far beyond the playing field. Every cheer, every hurdle, every victory here is a step towards a brighter future."
                    </p>
                    <p className="font-bold text-white text-2xl mt-5">- Kamal Singh</p>
                    <p className="text-cyan-200 font-semibold text-xl">Founder, Head Mentor & MD</p>
                </div>
            </div>
        </div>
    </div>
);


const TestimonialsSection = () => (
    <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">What Our Members Say</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-white p-8 rounded-xl shadow-md transform hover:scale-105 transition-transform duration-300">
                        <Star className="text-yellow-400 w-6 h-6 mb-4" fill="currentColor" />
                        <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                        <div className="flex items-center">
                            <div className="font-bold text-gray-800">{testimonial.name}</div>
                            <div className="text-sm text-gray-500 ml-2">- {testimonial.parent || testimonial.athlete}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const Gallery = () => (
      <div className="w-full bg-gray-50 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Our Gallery</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">A glimpse into our vibrant community and the moments that define us.</p>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={3}
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        className="w-11/12 mx-auto"
      >
        {images.map((src, index) => (
          <SwiperSlide key={index}>
            <img
              src={src}
              alt={`Academy ${index}`}
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );

const HomePage = ({ setCurrentPage }) => (
    <>
        <HeroSection setCurrentPage={setCurrentPage} />
        <ProgramsSection />
        <FounderSection />
        <Gallery />
        <Location />
        <BranchesSection />
        <TestimonialsSection />
    </>
);


export default function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    const navLinks = ['Home', 'About', 'Contact'];

    const renderPage = () => {
        const page = currentPage.toLowerCase();
        switch (page) {
            case 'home':
                return <HomePage setCurrentPage={setCurrentPage} />;
            case 'about':
                return <AboutPage />;
            case 'contact':
                return <ContactPage />
            default:
                return <HomePage setCurrentPage={setCurrentPage} />;
        }
    };
    
    useEffect(() => {
        window.scrollTo(0, 0); 
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.classList.add('fade-in');
            const timer = setTimeout(() => mainContent.classList.remove('fade-in'), 500);
            return () => clearTimeout(timer);
        }
    }, [currentPage]);

    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Header */}
            <header className="bg-white/80 text-gray-800 sticky top-0 z-50 backdrop-blur-sm shadow-sm">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div 
                        className="text-2xl font-bold cursor-pointer flex items-center"
                        onClick={() => setCurrentPage('home')}
                    >
                       <Logo />
                       <span>KD Sports <span className="text-yellow-300">Academy</span></span>
                    </div>
                    <nav className="hidden md:flex gap-8 items-center">
                        {navLinks.map(link => (
                            <button 
                                key={link} 
                                onClick={() => setCurrentPage(link.toLowerCase())}
                                className={`text-lg transition font-medium ${currentPage === link.toLowerCase() ? 'text-teal-500' : 'text-gray-600 hover:text-teal-500'}`}
                            >
                                {link}
                            </button>
                        ))}
                    </nav>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700">
                            {isMenuOpen ? <X size={28}/> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white shadow-lg">
                        <nav className="flex flex-col items-center gap-4 py-4">
                            {navLinks.map(link => (
                                <button 
                                    key={link} 
                                    onClick={() => {
                                        setCurrentPage(link.toLowerCase());
                                        setIsMenuOpen(false);
                                    }}
                                    className={`text-xl py-2 font-semibold ${currentPage === link.toLowerCase() ? 'text-teal-500' : 'text-gray-700'}`}
                                >
                                    {link}
                                </button>
                            ))}
                        </nav>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main id="main-content">{renderPage()}</main>

            {/* Footer */}
            <footer className="bg-gray-800 text-gray-300">
                <div className="container mx-auto px-6 py-12">
                    <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4">KD Sports <span className="text-yellow-300">Academy</span></h3>
                            <p className="text-gray-400">Committed to excellence in sports training and athlete development.</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
                            <ul>
                                {navLinks.map(link => (
                                    <li key={link} className="mb-2">
                                        <button onClick={() => setCurrentPage(link.toLowerCase())} className="hover:text-teal-300">{link}</button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
                            <ul className="space-y-3">
                                <li className="flex items-center justify-center md:justify-start"><MapPin size={16} className="mr-3" /> CMS, Sector C, Ansal API Golf City, Lucknow</li>
                                <li className="flex items-center justify-center md:justify-start"><Phone size={16} className="mr-3" /> (+91) 9044133672</li>
                                <li className="flex items-center justify-center md:justify-start"><Mail size={16} className="mr-3" />kdsportsacademylucknow@gmail.com</li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500">
                        <p>&copy; {new Date().getFullYear()} KD Sports Academy. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
            
            <style>{`
                @keyframes fade-in-down { 0% { opacity: 0; transform: translateY(-20px); } 100% { opacity: 1; transform: translateY(0); } }
                @keyframes fade-in-up { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }
                @keyframes fadeInSlideUp { from { opacity: 0; transform: translateY(20px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
                .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }
                .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
                .animate-fade-in-slide-up { animation: fadeInSlideUp 0.8s ease-out forwards; }
                #main-content.fade-in { animation: fadeIn 0.5s ease-in-out; }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                .program-card:hover { transform: translateY(-0.5rem) rotateY(5deg) rotateX(5deg) scale(1.05); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
                @keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
                .animate-scroll { animation: scroll 40s linear infinite; }
            `}</style>
        </div>
    );
}