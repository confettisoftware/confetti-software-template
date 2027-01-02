import Layout from '../components/Layout';
import ConfettiAnimation from '../components/ConfettiAnimation';
import StructuredData from '../components/StructuredData';
import Link from 'next/link';
import Image from 'next/image';
import { trackAppStoreClick, trackEmailClick } from '../utils/analytics';

const Home = () => {
    return (
        <Layout
            title="Confetti Software | Fun Apps for iPhone & iPad"
            description="Fun apps for iPhone & iPad. Math Flash, SudokuPlus, TicTacToe+, and LineWatch+ on the App Store."
        >
            <StructuredData
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'SoftwareApplication',
                    name: 'Confetti Software',
                    description: 'Educational mobile apps that make learning fun',
                    url: 'https://confettisoftware.com',
                    applicationCategory: 'EducationalApplication',
                    operatingSystem: 'iOS',
                    offers: {
                        '@type': 'Offer',
                        price: '0',
                        priceCurrency: 'USD'
                    },
                    publisher: {
                        '@type': 'Organization',
                        name: 'Confetti Software',
                        url: 'https://confettisoftware.com'
                    }
                }}
            />
            <ConfettiAnimation />

            {/* Apps Section */}
            <section className="py-12 sm:py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                        {/* Math Flash */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/mathflash" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-blue-50/50 to-blue-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/mathflash-icon-optimized.png"
                                                alt="Math Flash App Icon"
                                                width={112}
                                                height={112}
                                                className="w-full h-full object-cover"
                                                priority
                                                placeholder="blur"
                                                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                                loading="eager"
                                                fetchPriority="high"
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        Math Flash
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Quick math practice</p>
                                    <a
                                        href="https://apps.apple.com/us/app/math-flash-fast-arithmetic/id6739975541"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block"
                                        onClick={() => trackAppStoreClick('Math Flash')}
                                    >
                                        <Image
                                            src="/images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                                            alt="Download on the App Store"
                                            width={120}
                                            height={40}
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* SudokuPlus */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/sudokuplus" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-green-50/50 to-green-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/sudokuplus-icon-optimized.png"
                                                alt="SudokuPlus App Icon"
                                                width={112}
                                                height={112}
                                                className="w-full h-full object-cover"
                                                priority
                                                placeholder="blur"
                                                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        SudokuPlus
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Classic puzzle game</p>
                                    <a
                                        href="https://apps.apple.com/us/app/sudokuplus-pure-logic/id6743255151"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block"
                                        onClick={() => trackAppStoreClick('SudokuPlus')}
                                    >
                                        <Image
                                            src="/images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                                            alt="Download on the App Store"
                                            width={120}
                                            height={40}
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* TicTacToe+ */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/tictactoe" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-purple-50/50 to-purple-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/tictactoe-icon-optimized.png"
                                                alt="TicTacToe+ App Icon"
                                                width={112}
                                                height={112}
                                                className="w-full h-full object-cover"
                                                priority
                                                placeholder="blur"
                                                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        TicTacToe+
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Classic strategy game</p>
                                    <a
                                        href="https://apps.apple.com/us/app/tictactoe-flux/id6746926512"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block"
                                        onClick={() => trackAppStoreClick('TicTacToe+')}
                                    >
                                        <Image
                                            src="/images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                                            alt="Download on the App Store"
                                            width={120}
                                            height={40}
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* LineWatch+ */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/linewatch" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-blue-50/50 to-purple-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/linewatch-icon-optimized.png"
                                                alt="LineWatch+ App Icon"
                                                width={128}
                                                height={128}
                                                className="w-full h-full object-cover"
                                                priority
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        LineWatch+
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Theme park wait alerts</p>
                                    <a
                                        href="https://apps.apple.com/us/app/linewatch/id6753585726"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block"
                                        onClick={() => trackAppStoreClick('LineWatch+')}
                                    >
                                        <Image
                                            src="/images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                                            alt="Download on the App Store"
                                            width={120}
                                            height={40}
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* ColorTrip */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/colortrip" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-amber-50/50 to-violet-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/colortrip-icon.png"
                                                alt="ColorTrip App Icon"
                                                width={128}
                                                height={128}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        ColorTrip
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Tie-dye color mixer</p>
                                    <a
                                        href="https://apps.apple.com/us/app/colortrip-tie-dye-mixer/id6759067812"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block"
                                        onClick={() => trackAppStoreClick('ColorTrip')}
                                    >
                                        <Image
                                            src="/images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                                            alt="Download on the App Store"
                                            width={120}
                                            height={40}
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>
                        {/* PalettePal */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/palettepal" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-rose-50/50 to-sky-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/palettepal-icon.png"
                                                alt="PalettePal App Icon"
                                                width={128}
                                                height={128}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        PalettePal
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Paint color mixer</p>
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
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>
                        {/* Noise Wheel */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/noisewheel" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-amber-50/50 to-indigo-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/noisewheel-icon.png"
                                                alt="Noise Wheel App Icon"
                                                width={128}
                                                height={128}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        Noise Wheel
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Brown, pink &amp; green noise</p>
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
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>
                        {/* GuessHue */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/guesshue" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-green-50/50 to-yellow-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/guesshue-icon.png"
                                                alt="GuessHue App Icon"
                                                width={128}
                                                height={128}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        GuessHue
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Daily color mixing game</p>
                                    <a
                                        href="https://apps.apple.com/us/app/guesshue-color-mixing-game/id6854013916"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block"
                                        onClick={() => trackAppStoreClick('GuessHue')}
                                    >
                                        <Image
                                            src="/images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                                            alt="Download on the App Store"
                                            width={120}
                                            height={40}
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>
                        {/* Ear Game */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/eargame" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-yellow-50/50 to-indigo-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/eargame-icon.png"
                                                alt="Ear Game App Icon"
                                                width={128}
                                                height={128}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        Ear Game
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Daily note matching game</p>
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
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>
                        {/* Trace-O-Matic */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/traceomatic" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-amber-50/50 to-teal-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/traceomatic-icon.png"
                                                alt="Trace-O-Matic App Icon"
                                                width={128}
                                                height={128}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        Trace-O-Matic
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Turn photos into line drawings</p>
                                    <a
                                        href="https://apps.apple.com/us/app/trace-o-matic-light-box/id6854837154"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block"
                                        onClick={() => trackAppStoreClick('Trace-O-Matic')}
                                    >
                                        <Image
                                            src="/images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg"
                                            alt="Download on the App Store"
                                            width={120}
                                            height={40}
                                            className="h-8 w-auto hover:opacity-80 transition-opacity"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>
                        {/* Clackbox */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/clackbox" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-red-50/50 to-green-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/clackbox-icon.png"
                                                alt="Clackbox App Icon"
                                                width={128}
                                                height={128}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        Clackbox
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">The classic Shut the Box game</p>
                                    <div className="text-xs text-gray-500 bg-gray-100 rounded-lg px-3 py-2 inline-block">Coming Soon</div>
                                </div>
                            </div>
                        </div>
                        {/* Tumblebones */}
                        <div className="group">
                            <div className="bg-white border border-black/[0.04] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-[box-shadow,transform] duration-300 motion-safe:group-hover:-translate-y-0.5 overflow-hidden">
                                <Link href="/tumblebones" className="block">
                                    <div className="aspect-square bg-gradient-to-br from-teal-50/50 to-amber-100/50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.12)] overflow-hidden">
                                            <Image
                                                src="/images/tumblebones-icon.png"
                                                alt="Tumblebones App Icon"
                                                width={128}
                                                height={128}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                </Link>
                                <div className="p-4 sm:p-6 text-center">
                                    <h3 className="text-lg font-medium text-black mb-3" style={{ textTransform: 'none' }}>
                                        Tumblebones
                                    </h3>
                                    <p className="text-sm text-gray-700 mb-4">Farkle, the push-your-luck dice game</p>
                                    <div className="text-xs text-gray-500 bg-gray-100 rounded-lg px-3 py-2 inline-block">Coming Soon</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative backdrop-blur-2xl bg-gradient-to-b from-white/20 to-white/5 border-t border-white/30 py-16 overflow-hidden">
                {/* Subtle confetti background */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-4 left-1/4 w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                    <div className="absolute top-8 right-1/3 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse delay-100"></div>
                    <div className="absolute top-12 left-1/2 w-1 h-1 bg-purple-400 rounded-full animate-pulse delay-200"></div>
                    <div className="absolute top-6 right-1/4 w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse delay-300"></div>
                    <div className="absolute top-10 left-1/3 w-1 h-1 bg-yellow-400 rounded-full animate-pulse delay-500"></div>
                </div>

                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
                    {/* Logo Section */}
                    <div className="mb-6">
                        <h3
                            className="font-bold text-black mb-0"
                            style={{
                                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
                                fontSize: '20px',
                                textTransform: 'none',
                                letterSpacing: '0.01em'
                            }}
                        >
                            Confetti
                        </h3>
                        <p
                            className="font-light text-gray-500 -mt-1"
                            style={{
                                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
                                fontSize: '11px',
                                letterSpacing: '0.06em'
                            }}
                        >
                            SOFTWARE
                        </p>
                    </div>

                    {/* Contact & Links Section */}
                    <div className="mb-6 space-y-3">
                        <a
                            href="mailto:info@confettisoftware.com"
                            className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800 hover:underline transition-colors"
                            onClick={trackEmailClick}
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                            <span>info@confettisoftware.com</span>
                        </a>
                        <div>
                            <Link href="/privacy" className="text-sm text-gray-600 hover:text-gray-800 hover:underline transition-colors">
                                Privacy
                            </Link>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="pt-4 border-t border-white/30">
                        <p className="text-xs text-gray-500 tracking-wider">© {new Date().getFullYear()} Confetti Software. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </Layout>
    );
};

export default Home;
