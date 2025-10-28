
import React, { useState, useEffect } from 'react';
import type { NavLink, Zone, Program } from './types';
import { NAV_LINKS, ZONES_DATA, PROGRAMS_DATA, GALLERY_IMAGES } from './constants';

// --- Helper Components defined outside the main component ---

interface SectionProps {
    id: string;
    title: string;
    subtitle?: string;
    children: React.ReactNode;
    className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = '' }) => (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-black text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-sky-400">
                {title}
            </h2>
            {subtitle && <p className="text-center text-lg text-gray-300 mb-12 max-w-3xl mx-auto">{subtitle}</p>}
            {children}
        </div>
    </section>
);

interface ZoneCardProps {
    zone: Zone;
}

const ZoneCard: React.FC<ZoneCardProps> = ({ zone }) => (
    <div className="bg-gray-800 rounded-xl p-8 transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl">
        <div className={`w-16 h-16 ${zone.color} rounded-full flex items-center justify-center mb-6`}>
            {zone.icon}
        </div>
        <h3 className="text-2xl font-bold mb-3">{zone.name}</h3>
        <p className="text-gray-400">{zone.description}</p>
    </div>
);


// --- Main App Component ---

const App: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const Header: React.FC = () => (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
            <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
                <a href="#" className="text-2xl font-black text-white">
                    바람소리길<span className="text-teal-400">축제</span>
                </a>
                <div className="hidden md:flex space-x-8">
                    {NAV_LINKS.map((link) => (
                        <a key={link.href} href={link.href} className="text-gray-300 hover:text-white transition-colors font-semibold">
                            {link.label}
                        </a>
                    ))}
                </div>
                <div className="md:hidden">
                    <button onClick={toggleMenu} className="text-white focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
                        </svg>
                    </button>
                </div>
            </nav>
            {isMenuOpen && (
                 <div className="md:hidden bg-gray-900/90 backdrop-blur-sm">
                    {NAV_LINKS.map((link) => (
                        <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="block text-center py-3 text-gray-300 hover:text-white hover:bg-gray-800 transition-colors font-semibold">
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );

    const Hero: React.FC = () => (
        <div className="relative h-screen flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/id/1018/1920/1080')" }}>
            <div className="absolute inset-0 bg-black/60"></div>
            <div className="relative px-4">
                <h1 className="text-4xl md:text-7xl font-black mb-4 leading-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-teal-300">금호강 바람소리길 축제</span>
                </h1>
                <p className="text-xl md:text-3xl font-bold text-gray-200 mb-8">'금호강, the(더) 축제'</p>
                <div className="bg-white/10 backdrop-blur-sm inline-block p-4 rounded-lg">
                    <p className="text-lg md:text-xl font-semibold">
                        📅 2025년 9월 27일(토) ~ 9월 28일(일)
                    </p>
                </div>
            </div>
        </div>
    );
    
    const About: React.FC = () => (
        <Section id="about" title="축제 소개" className="bg-gray-800">
            <div className="max-w-4xl mx-auto text-center text-lg text-gray-300 space-y-6">
                <p>대구 북구를 대표하는 <span className="font-bold text-teal-300">금호강 바람소리길 축제</span>는 금호강의 아름다운 자연을 배경으로 모든 세대가 함께 즐기는 종합 문화 예술 축제입니다.</p>
                <p>2015년부터 시작되어 북구의 가치를 더하고, 더 많이 놀고, 더 많이 쉬며, 더 많은 추억을 만드는 <span className="font-bold text-sky-300">'금호강, the(더) 축제'</span>를 슬로건으로 주민과 함께 만들어갑니다.</p>
                <p>특히, 다회용기 사용과 폐현수막 재활용 등 환경을 생각하는 <span className="font-bold text-green-300">친환경 축제</span>로 지속 가능한 즐거움을 추구합니다.</p>
            </div>
        </Section>
    );

    const EventZones: React.FC = () => (
        <Section id="zones" title="6개의 테마 공간" subtitle="축제장은 6개의 테마별 공간으로 구성되어 다채로운 즐거움을 선사합니다.">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ZONES_DATA.map(zone => <ZoneCard key={zone.name} zone={zone} />)}
            </div>
        </Section>
    );
    
    const ProgramTable: React.FC = () => (
        <Section id="programs" title="주요 행사 내용" subtitle="남녀노소 누구나 즐길 수 있는 풍성한 프로그램이 준비되어 있습니다." className="bg-gray-800">
            <div className="max-w-5xl mx-auto bg-gray-900 rounded-lg shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-700">
                            <tr>
                                <th className="p-4 md:p-6 text-lg font-bold w-1/3">구분</th>
                                <th className="p-4 md:p-6 text-lg font-bold">주요 프로그램</th>
                            </tr>
                        </thead>
                        <tbody>
                            {PROGRAMS_DATA.map((program, index) => (
                                <tr key={program.category} className={index % 2 === 0 ? 'bg-gray-800' : 'bg-gray-800/50'}>
                                    <td className="p-4 md:p-6 font-semibold align-top">{program.category}</td>
                                    <td className="p-4 md:p-6 text-gray-300">{program.details}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <p className="text-center text-sm text-gray-500 p-4">* 상기 내용은 주최 측 사정에 따라 변경될 수 있습니다.</p>
            </div>
        </Section>
    );

    const Gallery: React.FC = () => (
        <Section id="gallery" title="축제 갤러리" subtitle="사진으로 미리 만나는 축제의 생생한 현장!">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {GALLERY_IMAGES.map((src, index) => (
                    <div key={index} className="overflow-hidden rounded-lg shadow-lg">
                        <img src={src} alt={`Festival scene ${index + 1}`} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500 ease-in-out"/>
                    </div>
                ))}
            </div>
        </Section>
    );

    const Location: React.FC = () => (
        <Section id="location" title="오시는 길" className="bg-gray-800">
            <div className="text-center max-w-3xl mx-auto">
                <div className="bg-gray-900 p-8 rounded-lg shadow-xl mb-8">
                    <div className="flex items-center justify-center mb-4">
                        <svg className="w-8 h-8 text-teal-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <h3 className="text-2xl font-bold">금호강 산격대교 하단 일원 (산격야영장)</h3>
                    </div>
                    <p className="text-gray-400">대구광역시 북구 산격동</p>
                </div>
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-2xl mb-8">
                     <img src="https://picsum.photos/seed/daegumap/1200/600" alt="Map of the festival location" className="w-full h-full object-cover"/>
                </div>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=산격야영장"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-gradient-to-r from-teal-500 to-sky-600 text-white font-bold py-3 px-8 rounded-full hover:scale-105 transform transition-transform duration-300"
                >
                    지도에서 보기
                </a>
            </div>
        </Section>
    );

    const Footer: React.FC = () => (
        <footer className="bg-gray-900 py-8">
            <div className="container mx-auto px-4 text-center text-gray-500">
                <p className="font-bold text-lg text-gray-300 mb-2">(재)행복북구문화재단</p>
                <p>&copy; {new Date().getFullYear()} Geumhogang Baramsorigil Festival. All rights reserved.</p>
            </div>
        </footer>
    );

    return (
        <div className="bg-gray-900 text-white">
            <Header />
            <main>
                <Hero />
                <About />
                <EventZones />
                <ProgramTable />
                <Gallery />
                <Location />
            </main>
            <Footer />
        </div>
    );
};

export default App;
