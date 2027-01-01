import Layout from '../components/Layout';
import Link from 'next/link';
import Image from 'next/image';

const fontStyle = {
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
};

const features = [
    {
        title: 'Roll and Shut',
        text: 'Roll the dice, then shut open tiles that add up to your roll. The fewer points left standing, the better.',
        color: 'bg-red-700',
        icon: 'M5 13l4 4L19 7'
    },
    {
        title: 'A Perfect 0',
        text: 'Get every tile down to shut the box, and the confetti flies.',
        color: 'bg-amber-500',
        icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z'
    },
    {
        title: 'Nine Tiles or Twelve',
        text: 'Play the classic board with 9 tiles or the longer one with 12. Each keeps its own best score.',
        color: 'bg-green-700',
        icon: 'M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2'
    },
    {
        title: 'Alone or Together',
        text: 'Play by yourself, or pass one device around with up to four players. The lowest score wins.',
        color: 'bg-sky-600',
        icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
    },
    {
        title: 'iPhone and iPad',
        text: 'Stop whenever you like. Your game is waiting when you come back.',
        color: 'bg-orange-600',
        icon: 'M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z'
    },
    {
        title: 'No Ads, No Sign-Up',
        text: 'No account, no coins and no tracking. It works without an internet connection.',
        color: 'bg-slate-700',
        icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
    }
];

const steps = [
    { title: 'Roll the Dice', text: 'Add up the two dice. That is the total you need to match.', color: 'bg-red-700' },
    {
        title: 'Shut Some Tiles',
        text: 'Pick any open tiles that make the same total. For a 9 that could be 9, or 4 and 5, or 1, 2 and 6.',
        color: 'bg-green-700'
    },
    { title: 'Keep Going', text: 'Roll until nothing fits. The tiles still open are your score, and 0 shuts the box.', color: 'bg-amber-500' }
];

const Clackbox = () => {
    return (
        <Layout
            title="Clackbox - The Classic Shut the Box Game | Confetti Software"
            description="Roll the dice and shut the tiles in this classic pub game for iPhone and iPad. Play alone or with up to four players. Free, with no ads."
        >
            {/* Hero Section */}
            <div className="min-h-screen bg-white text-black relative overflow-hidden flex items-center justify-center px-4">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="w-28 h-28 mx-auto mb-12 rounded-2xl bg-white/90 border border-white/40 shadow-2xl overflow-hidden sm:backdrop-blur-md sm:bg-white/30">
                        <Image
                            src="/images/clackbox-icon.png"
                            alt="Clackbox App Icon"
                            width={112}
                            height={112}
                            className="w-full h-full object-cover"
                            priority
                        />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-black mb-6" style={{ ...fontStyle, textTransform: 'none' }}>
                        Clackbox
                    </h1>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto mb-12">The classic Shut the Box game</p>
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

            {/* Download Section: switch to the App Store badge once the app is live */}
            <section className="py-20 bg-white">
                <div className="max-w-2xl mx-auto text-center px-4 sm:px-6">
                    <h2 className="text-2xl font-light text-black mb-6" style={fontStyle}>
                        Coming Soon
                    </h2>
                    <p className="text-gray-600 mb-8">Clackbox is coming to the App Store for iPhone and iPad. It will be free.</p>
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

export default Clackbox;
