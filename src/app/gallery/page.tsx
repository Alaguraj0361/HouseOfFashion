import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryTabs from "@/components/GalleryTabs";

export default function GalleryPage() {
    return (
        <>
            <Navbar />
            <main style={{ marginTop: '80px' }}>
                <section className="section container">
                    <div className="text-center">
                        <h1 className="section-title">Our Exclusive Collection</h1>
                        <div className="section-line"></div>
                        <p style={{ maxWidth: '700px', margin: '0 auto', color: '#666' }}>
                            Browse through our masterpiece creations. Whether you are looking for a
                            bridal masterpiece or a chic daily wear outfit, we have something for every occasion.
                        </p>
                    </div>
                </section>

                <section className="section" style={{ backgroundColor: 'var(--section-bg)' }}>
                    <div className="container">
                        <GalleryTabs />
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
