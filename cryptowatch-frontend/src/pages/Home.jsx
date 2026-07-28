import Navbar from "../components/Navbar";

function Home() {
    return (
        <>
            <Navbar />

            <div className="h-screen flex items-center justify-center">
                <h1 className="text-5xl font-bold">
                    Home Page
                </h1>
            </div>
        </>
    );
}

export default Home;