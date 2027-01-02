import Layout from '../components/Layout';
import Link from 'next/link';

const PrivacyPolicy = () => {
    return (
        <Layout
            title="Privacy - Confetti Software"
            description="Privacy Policy for Confetti Software apps. Learn how we protect your data and respect your privacy in Math Flash, SudokuPlus, TicTacToe+, and LineWatch+."
        >
            {/* Hero Section */}
            <div className="min-h-screen bg-white text-black relative overflow-hidden flex items-center justify-center px-4">
                <div className="text-center max-w-4xl mx-auto">
                    <h1
                        className="text-3xl sm:text-4xl font-bold text-black mb-6"
                        style={{
                            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
                            textTransform: 'none'
                        }}
                    >
                        Privacy
                    </h1>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto mb-12">Your privacy matters to us</p>
                    <p className="text-sm text-gray-500 mb-12">Last Updated: January 1, 2027</p>
                </div>
            </div>

            {/* Content Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30 mb-8">
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                            At Confetti Software, we take your privacy seriously. Our apps, including Math Flash, SudokuPlus, TicTacToe+, LineWatch+, ColorTrip,
                            PalettePal, Noise Wheel, GuessHue, Ear Game, Trace-O-Matic, Clackbox, and Tumblebones, are designed to respect your data and
                            protect your privacy.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                Data Collection
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">
                                Some of our apps (including TicTacToe+ and SudokuPlus) display banner ads using Google AdMob. AdMob may collect:
                            </p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>Advertising Identifier (IDFA)</li>
                                <li>Approximate location (via IP address)</li>
                            </ul>
                            <p className="text-sm text-gray-600">
                                This data is used solely to serve and measure ads. Confetti Software does not collect, store,
                                or share this advertising data itself.
                            </p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                LineWatch+ Specific Privacy
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">
                                LineWatch+ requires additional permissions and data handling for its core functionality:
                            </p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>
                                    <strong>Location Services:</strong> LineWatch+ collects your location data to provide directions to theme park attractions and to enhance your in-park experience. Location data is used for navigation purposes and is not stored on our servers or shared with third parties. You can control location permissions through your device settings at any time.
                                </li>
                                <li>
                                    <strong>Push Notifications:</strong> We collect your device token to send ride wait time alerts. This token is used solely
                                    for delivering notifications and is not linked to your personal identity.
                                </li>
                                <li>
                                    <strong>Ride Preferences:</strong> Your selected rides and wait time thresholds are stored locally on your device and
                                    temporarily on our servers to monitor wait times and send timely alerts.
                                </li>
                                <li>
                                    <strong>Wait Time Data:</strong> We fetch real-time ride wait times from Queue-Times.com API. This data is not personal
                                    information and is publicly available.
                                </li>
                                <li>
                                    <strong>No Personal Data:</strong> We do not collect your name, email, or any personally identifiable information.
                                </li>
                            </ul>
                            <p className="text-sm text-gray-600">
                                You can disable push notifications at any time through your device settings. When notifications are disabled, we stop monitoring
                                your preferences and delete any temporary data.
                            </p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                PalettePal Specific Privacy
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">PalettePal does not collect any data. Everything stays on your device:</p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>
                                    <strong>Photos:</strong> You choose reference photos with the system photo picker, which gives PalettePal access only to
                                    the photo you pick. Photos are read on your device and are never uploaded.
                                </li>
                                <li>
                                    <strong>Saved Palettes:</strong> Saved recipes and palettes, including a small copy of a palette&apos;s photo, are stored
                                    only in the app on your device.
                                </li>
                                <li>
                                    <strong>No Accounts, Ads, or Tracking:</strong> PalettePal has no sign-in, no ads, and no analytics, and it does not
                                    connect to our servers.
                                </li>
                            </ul>
                            <p className="text-sm text-gray-600">Deleting the app removes all of its data from your device.</p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                Noise Wheel Specific Privacy
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">Noise Wheel does not collect any data. Everything stays on your device:</p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>
                                    <strong>Sounds and Settings:</strong> Your favorites, last sound, timer, and a count of nights used (to time a rating
                                    request) are stored only in the app on your device.
                                </li>
                                <li>
                                    <strong>No Microphone:</strong> Noise Wheel makes sound and never listens. It does not ask for microphone access.
                                </li>
                                <li>
                                    <strong>No Accounts, Ads, or Tracking:</strong> Noise Wheel has no sign-in, no ads, and no analytics, and it does not
                                    connect to our servers.
                                </li>
                            </ul>
                            <p className="text-sm text-gray-600">Deleting the app removes all of its data from your device.</p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                GuessHue Specific Privacy
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">GuessHue does not collect any data. Everything stays on your device:</p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>
                                    <strong>Scores and Settings:</strong> Your daily scores, current round, and sound setting are stored only in the app on your
                                    device.
                                </li>
                                <li>
                                    <strong>Photos:</strong> GuessHue can save a picture of your result to Photos, but only when you choose to. It cannot see
                                    your photo library.
                                </li>
                                <li>
                                    <strong>No Accounts, Ads, or Tracking:</strong> GuessHue has no sign-in, no ads, and no analytics, and it does not connect
                                    to our servers.
                                </li>
                            </ul>
                            <p className="text-sm text-gray-600">Deleting the app removes all of its data from your device.</p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                Ear Game Specific Privacy
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">Ear Game does not collect any data. Everything stays on your device:</p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>
                                    <strong>Scores:</strong> Your daily scores and current round are stored only in the app on your device.
                                </li>
                                <li>
                                    <strong>No Microphone:</strong> Ear Game plays notes and never listens. It does not ask for microphone access.
                                </li>
                                <li>
                                    <strong>Photos:</strong> Ear Game can save a picture of your result to Photos, but only when you choose to. It cannot see
                                    your photo library.
                                </li>
                                <li>
                                    <strong>No Accounts, Ads, or Tracking:</strong> Ear Game has no sign-in, no ads, and no analytics, and it does not connect
                                    to our servers.
                                </li>
                            </ul>
                            <p className="text-sm text-gray-600">Deleting the app removes all of its data from your device.</p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                Trace-O-Matic Specific Privacy
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">Trace-O-Matic does not collect any data. Everything stays on your device:</p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>
                                    <strong>Photos:</strong> You choose pictures with Apple&apos;s photo picker, so Trace-O-Matic only sees the ones you pick.
                                    Outlines are made on your device. The app does not upload your pictures or keep copies of them.
                                </li>
                                <li>
                                    <strong>Rating Requests:</strong> The app counts finished drawings and remembers when it last asked for a rating, so that it
                                    does not ask too often. This stays on your device.
                                </li>
                                <li>
                                    <strong>No Accounts, Ads, or Tracking:</strong> Trace-O-Matic has no sign-in, no ads, and no analytics, and it does not
                                    connect to our servers. The Privacy and Support links open this website in your browser.
                                </li>
                            </ul>
                            <p className="text-sm text-gray-600">Deleting the app removes all of its data from your device.</p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                Clackbox Specific Privacy
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">Clackbox does not collect any data. Everything stays on your device:</p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>
                                    <strong>Games and Statistics:</strong> The game in progress, any player names you enter, and your scores and statistics for
                                    each board are saved only on your device. Player names are optional.
                                </li>
                                <li>
                                    <strong>Settings:</strong> Your board theme and your sound, haptics, and hints choices are saved only on your device.
                                </li>
                                <li>
                                    <strong>Sharing:</strong> Nothing is shared unless you tap the share button. You then choose where to send your result,
                                    which includes the scores, any player names in that game, and a link to this website.
                                </li>
                                <li>
                                    <strong>Rating Requests:</strong> The app counts finished games and remembers when it last asked for a rating, so that it
                                    does not ask too often. This stays on your device.
                                </li>
                                <li>
                                    <strong>No Accounts, Ads, or Tracking:</strong> Clackbox has no sign-in, no ads, and no analytics, and it does not connect
                                    to our servers. The Privacy and Support links open this website in your browser.
                                </li>
                            </ul>
                            <p className="text-sm text-gray-600">Deleting the app removes all of its data from your device.</p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                Tumblebones Specific Privacy
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">Tumblebones does not collect any data. Everything stays on your device:</p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>
                                    <strong>Games and Statistics:</strong> The game in progress, any player names you enter, and your statistics against
                                    the computer are saved only on your device. Player names are optional.
                                </li>
                                <li>
                                    <strong>Settings:</strong> Your game choices, such as the difficulty and target score, and your sound and music choices are
                                    saved only on your device.
                                </li>
                                <li>
                                    <strong>Rating Requests:</strong> The app counts finished games and remembers when it last asked for a rating, so that it
                                    does not ask too often. This stays on your device.
                                </li>
                                <li>
                                    <strong>No Accounts, Ads, or Tracking:</strong> Tumblebones has no sign-in, no ads, and no analytics, and it does not connect
                                    to our servers. The Privacy and Support links open this website in your browser.
                                </li>
                            </ul>
                            <p className="text-sm text-gray-600">Deleting the app removes all of its data from your device.</p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                Data Storage and Retention
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">
                                <strong>LineWatch+ Data Handling:</strong>
                            </p>
                            <ul className="list-disc list-inside mb-4 text-sm text-gray-600 space-y-2">
                                <li>Location data is used only for providing directions and is never stored or transmitted to our servers</li>
                                <li>Device tokens are stored securely and used only for push notifications</li>
                                <li>Ride preferences are temporarily cached for monitoring purposes and sending alerts</li>
                                <li>No user data is permanently stored on our servers</li>
                                <li>All data is automatically purged when you disable notifications</li>
                            </ul>
                            <p className="text-sm text-gray-600 mb-4">
                                <strong>Third-Party Services:</strong> LineWatch+ uses Queue-Times.com for wait time data and Apple Maps for providing directions. Location services use Apple&apos;s native iOS location APIs. Please review their respective privacy policies for information about their data practices.
                            </p>
                            <p className="text-sm text-gray-600">
                                <strong>Location Permission Control:</strong> You have full control over location access. LineWatch+ will request permission before accessing your location, and you can revoke this permission at any time through iOS Settings → Privacy & Security → Location Services.
                            </p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                Remove Ads
                            </h2>
                            <p className="text-sm text-gray-600">
                                Apps with ads include a one-time in-app purchase to remove ads permanently. When ads are removed, no advertising data is
                                collected.
                            </p>
                        </div>

                        <div className="backdrop-blur-sm bg-white/20 rounded-2xl p-8 border border-white/30">
                            <h2
                                className="text-xl font-medium text-black mb-4"
                                style={{
                                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
                                }}
                            >
                                Contact
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">
                                If you have any questions about our Privacy Policy, please contact us at{' '}
                                <a href="mailto:info@confettisoftware.com" className="text-black hover:underline font-medium">
                                    info@confettisoftware.com
                                </a>
                                .
                            </p>
                        </div>
                    </div>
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

export default PrivacyPolicy;
