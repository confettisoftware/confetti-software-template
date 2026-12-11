import Layout from '../components/Layout';
import Link from 'next/link';
import Image from 'next/image';
import { trackAppStoreClick } from '../utils/analytics';

const fontStyle = {
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
};

const features = [
    {
        title: 'Any Color, as a Recipe',
        text: 'Pick a color on the wheel and get the acrylic tubes to mix, in simple parts you can measure on your palette.',
        color: 'bg-rose-500',
        icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01'
    },
    {
        title: 'Real Paints',
        text: 'More than 700 acrylics from eight paint lines, mixed the way pigments behave, so blue and yellow make green, not gray.',
        color: 'bg-amber-500',
        icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z'
    },
    {
        title: 'My Paints',
        text: 'Add the tubes you own and recipes use only those. PalettePal suggests tubes that would improve a mix.',
        color: 'bg-emerald-500',
        icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
    },
    {
        title: 'Colors from Photos',
        text: 'Tap or drag on a reference photo with a magnifier to sample the exact spot. PalettePal finds the photo’s main colors, and Values shows it in grayscale.',
        color: 'bg-sky-500',
        icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
    },
    {
        title: 'Color Harmonies',
        text: 'Build complementary, triadic and other harmonies on the wheel and get a recipe for every color in the set.',
        color: 'bg-violet-500',
        icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z'
    },
    {
        title: 'Saved Palettes',
        text: 'Save a recipe, a whole harmony, or a photo palette with its photo, ready when you get to the easel.',
        color: 'bg-slate-700',
        icon: 'M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z'
    }
];

const steps = [
    { title: 'Pick a color', text: 'Use the wheel or a photo.', color: 'bg-rose-500' },
    { title: 'Choose your paints', text: 'Your brand, or only the tubes you own.', color: 'bg-amber-500' },
    { title: 'Mix the recipe', text: 'Tubes and parts, with a preview of how close the mix gets.', color: 'bg-sky-500' }
];

const PalettePal = () => {
    return (
        <Layout
            title="PalettePal - Paint Recipes for Any Color | Confetti Software"
            description="PalettePal turns any color into an acrylic paint recipe. Pick from a color wheel or a photo and see which tubes to mix and in what parts. 700+ paints from 8 paint lines."
        >
            {/* Hero Section */}
            <div className="min-h-screen bg-white text-black relative overflow-hidden flex items-center justify-center px-4">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="w-28 h-28 mx-auto mb-12 rounded-2xl bg-white/90 border border-white/40 shadow-2xl overflow-hidden sm:backdrop-blur-md sm:bg-white/30">
                        <Image
                            src="/images/palettepal-icon.png"
                            alt="PalettePal App Icon"
                            width={112}
                            height={112}
                            className="w-full h-full object-cover"
                            priority
                        />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-black mb-6" style={{ ...fontStyle, textTransform: 'none' }}>
                        PalettePal
                    </h1>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto mb-12">Paint color mixer</p>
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
                    <p className="text-gray-600 mb-8">Download PalettePal from the App Store for iPhone and iPad</p>
                    <a
                        href="https://apps.apple.com/us/app/palettepal-paint-color-mixer/id6845920854"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block"
                        onClick={() => trackAppStoreClick('PalettePal')}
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

export default PalettePal;
