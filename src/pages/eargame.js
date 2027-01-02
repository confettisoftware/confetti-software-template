import Layout from '../components/Layout';
import Link from 'next/link';
import Image from 'next/image';
import { trackAppStoreClick } from '../utils/analytics';

const fontStyle = {
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
};

const features = [
    {
        title: 'Watch the Waves Lock',
        text: 'Your note and the mystery note each have a sound wave. Match them and the two waves lock together.',
        color: 'bg-indigo-700',
        icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
    },
    {
        title: 'Daily Challenge',
        text: 'Three new notes every day, the same for everyone. Come back tomorrow to keep your streak going.',
        color: 'bg-sky-500',
        icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
    },
    {
        title: 'No Lessons Needed',
        text: 'No notes to read and no terms to learn. Replay the mystery note as often as you like and tune by ear.',
        color: 'bg-amber-500',
        icon: 'M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3'
    },
    {
        title: 'Unlimited Free Play',
        text: 'Play as many rounds as you like. Each one has three fresh notes and never changes your daily score or streak.',
        color: 'bg-teal-700',
        icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
    },
    {
        title: 'Challenge Friends',
        text: 'Share a picture of your three matches. It shows how close you got without giving away the notes.',
        color: 'bg-pink-700',
        icon: 'M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z'
    },
    {
        title: 'No Ads, No Sign-Up',
        text: 'No account and no tracking. It works offline, and your scores stay on your iPhone.',
        color: 'bg-slate-700',
        icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
    }
];

const steps = [
    { title: 'Listen', text: 'Tap to hear the mystery note. Play it again whenever you want.', color: 'bg-amber-500' },
    { title: 'Slide', text: 'Move your note up or down until the two sound the same. Faster goes further.', color: 'bg-indigo-700' },
    {
        title: 'Check',
        text: 'Hear both together and get a score and a hint. You get three tries for each note, and your best one counts.',
        color: 'bg-teal-700'
    }
];

const EarGame = () => {
    return (
        <Layout
            title="Ear Game - Daily Note Matching Game | Confetti Software"
            description="Hear a mystery note and slide yours until they sound the same. Three new notes every day, unlimited Free Play and no ads."
        >
            {/* Hero Section */}
            <div className="min-h-screen bg-white text-black relative overflow-hidden flex items-center justify-center px-4">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="w-28 h-28 mx-auto mb-12 rounded-2xl bg-white/90 border border-white/40 shadow-2xl overflow-hidden sm:backdrop-blur-md sm:bg-white/30">
                        <Image
                            src="/images/eargame-icon.png"
                            alt="Ear Game App Icon"
                            width={112}
                            height={112}
                            className="w-full h-full object-cover"
                            priority
                        />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-black mb-6" style={{ ...fontStyle, textTransform: 'none' }}>
                        Ear Game
                    </h1>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto mb-12">Daily note matching game</p>
                </div>
            </div>

            {/* Features Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-light text-black mb-8 tracking-wider" style={fontStyle}>
                            Features
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature) => (
                            <div key={feature.title} className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-medium text-black mb-4" style={fontStyle}>
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{feature.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-light text-black mb-8 tracking-wider" style={fontStyle}>
                            How It Works
                        </h2>
                    </div>

                    <div className="space-y-12">
                        {steps.map((step, index) => (
                            <div key={step.title} className="flex flex-col md:flex-row items-center gap-8">
                                <div
                                    className={`flex-shrink-0 w-16 h-16 ${step.color} rounded-full flex items-center justify-center text-white font-bold text-xl`}
                                >
                                    {index + 1}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-medium text-black mb-4" style={fontStyle}>
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-600">{step.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Download Section */}
            <section className="py-20 bg-white">
                <div className="max-w-2xl mx-auto text-center px-4 sm:px-6">
                    <h2 className="text-2xl font-light text-black mb-6" style={fontStyle}>
                        Available Now
                    </h2>
                    <p className="text-gray-600 mb-8">Download Ear Game free from the App Store for iPhone</p>
                    <a
                        href="https://apps.apple.com/us/app/ear-game/id6854470566"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block"
                        onClick={() => trackAppStoreClick('Ear Game')}
                    >
                        <Image
                            src="/images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                            alt="Download on the App Store"
                            width={120}
                            height={40}
                            className="h-10 w-auto hover:opacity-80 transition-opacity mx-auto"
                        />
                    </a>
                </div>
            </section>

            {/* Back to Apps Section */}
            <section className="py-20 bg-white">
                <div className="max-w-2xl mx-auto text-center px-4 sm:px-6">
                    <div>
                        <Link
                            href="/"
                            className="inline-block px-8 py-3 backdrop-blur-sm bg-white/20 border border-white/30 text-gray-700 hover:bg-white/30 hover:text-black transition-all duration-200 rounded-xl"
                        >
                            Back to Our Apps
                        </Link>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default EarGame;
