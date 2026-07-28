function Hero() {

    return (

        <section className="max-w-7xl mx-auto px-8 py-24">

            <div className="grid md:grid-cols-2 gap-12 items-center">

                <div>

                    <h1 className="text-6xl font-bold leading-tight">

                        Track Crypto

                        <span className="text-blue-500">

                            {" "}Like Never Before.

                        </span>

                    </h1>

                    <p className="mt-8 text-gray-400 text-lg leading-8">

                        Monitor cryptocurrency prices in real time,
                        build your watchlist,
                        receive instant alerts,
                        and analyse market trends effortlessly.

                    </p>

                    <div className="mt-10 flex gap-5">

                        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg">

                            Explore Market

                        </button>

                        <button className="border border-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600">

                            Get Started

                        </button>

                    </div>

                </div>

                <div className="flex justify-center">

                    <div className="w-80 h-80 rounded-full bg-blue-500/20 flex justify-center items-center">

                        <span className="text-8xl">

                            📈

                        </span>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Hero;