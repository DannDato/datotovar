import { lazy, Suspense, useEffect, useState } from "react";
import MainLayout from "../layout/MainLayout";
import Mesh from "../elements/Mesh";

import Main from "../components/Main";
import Bio from "../components/Bio";
import Proys from "../components/Proys";
import Socials from "../components/Socials";
import Footer from "../components/Footer";
import SpotifyWidget from "../components/SpotifyWidget";

const Photos = lazy(() => import("../components/Photos"));

function Home(){
    const [showDeferredSections, setShowDeferredSections] = useState(false);

    useEffect(() => {
        const idleCallback = window.requestIdleCallback
            ? window.requestIdleCallback(() => setShowDeferredSections(true), { timeout: 1200 })
            : setTimeout(() => setShowDeferredSections(true), 250);

        return () => {
            if (window.cancelIdleCallback && typeof idleCallback === "number") {
                window.cancelIdleCallback(idleCallback);
                return;
            }

            clearTimeout(idleCallback);
        };
    }, []);

    return(
        <MainLayout>

            <section className="min-h-[60vh] flex flex-col-reverse md:flex-row m-0">
                <div className="w-full md:w-3/6 p-4 md:p-8 flex justify-center">
                    <SpotifyWidget />
                </div>
                <div className="w-full md:w-3/6 relative bg-[var(--background)]/80 backdrop-blur-md text-white p-6 md:p-8 m-0 border border-[var(--primary)]/30">
                    <Mesh />
                    <div className="relative z-10 flex flex-col gap-16 md:gap-24">
                        <Main />
                        <Proys />
                        <Socials />
                        <Bio />
                    </div>
                </div>
            </section>

            {showDeferredSections && (
                <Suspense fallback={<div className="h-20" aria-hidden="true" />}>
                    <Photos />
                </Suspense>
            )}

            <Footer />
        </MainLayout>
    )
}

export default Home;