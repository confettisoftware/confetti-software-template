import Layout from '../components/Layout';
import Link from 'next/link';
import Image from 'next/image';
import { trackAppStoreClick } from '../utils/analytics';

const fontStyle = {
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
};

const features = [
    {
        title: 'Every Color of Noise',
        text: 'Brown, pink, green, blue, violet and white, on one wheel. Drag anywhere to hear the blend between them.',
        color: 'bg-amber-700',
        icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01'
    },
    {
        title: 'Never Loops',
        text: 'Every sound is made live on your iPhone. There is no recording, so there is no repeating pattern to notice.',
        color: 'bg-emerald-500',
        icon: 'M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z'
    },
    {
        title: 'Sleep Timer',
        text: 'Play for 15 minutes or up to 8 hours. The sound fades away slowly at the end instead of stopping suddenly.',
        color: 'bg-sky-500',
        icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
    },
    {
        title: 'Night Screen',
        text: 'Just a dim clock and what is playing. The sound keeps going when your phone is locked, too.',
        color: 'bg-indigo-500',
        icon: 'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z'
    },
    {
        title: 'Favorites',
        text: 'Save any spot on the wheel and bring it back with one tap. Your last sound and timer are remembered.',
        color: 'bg-pink-500',
        icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
    },
    {
        title: 'No Ads, No Setup',
        text: 'No account, no questions, and no ads to wake you up. In English, Spanish, French, German and Japanese.',
        color: 'bg-slate-700',
        icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
    }
];

const steps = [
    { title: 'Spin the wheel', text: 'Drag around for the color, and toward the center for white noise.', color: 'bg-amber-700' },
    { title: 'Set a timer', text: 'Or let it play all night.', color: 'bg-sky-500' },
    { title: 'Drift off', text: 'The screen dims, and the sound fades when the time is up.', color: 'bg-indigo-500' }
];

const NoiseWheel = () => {
    return (
        <Layout
            title="Noise Wheel - Brown, Pink & Green Noise | Confetti Software"
            description="Spin a color wheel to hear brown, pink, green, blue, violet and white noise, and every blend between. Made live, so it never loops. Sleep timer, night screen, no ads."
        >
            {/* Hero Section */}
            <div className="min-h-screen bg-white text-black relative overflow-hidden flex items-center justify-center px-4">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="w-28 h-28 mx-auto mb-12 rounded-2xl bg-white/90 border border-white/40 shadow-2xl overflow-hidden sm:backdrop-blur-md sm:bg-white/30">
                        <Image
                            src="/images/noisewheel-icon.png"
                            alt="Noise Wheel App Icon"
                            width={112}
                            height={112}
                            className="w-full h-full object-cover"
                            priority
                        />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-black mb-6" style={{ ...fontStyle, textTransform: 'none' }}>
                        Noise Wheel
                    </h1>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto mb-12">Brown, pink &amp; green noise</p>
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
                    <p className="text-gray-600 mb-8">Download Noise Wheel free from the App Store for iPhone</p>
                    <a
                        href="https://apps.apple.com/us/app/noise-wheel-brown-pink-green/id6853500091"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block"
                        onClick={() => trackAppStoreClick('Noise Wheel')}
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

export default NoiseWheel;
