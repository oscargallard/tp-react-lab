function MapaUpateco() {
    return (
        <main className="mapa-page">
            <section className="mapa-card" aria-labelledby="titulo-mapa">
                <span className="mapa-badge">Grupo 1 · UPATecO</span>
                <h1 id="titulo-mapa">Ubicación de UPATecO</h1>
                <p className="mapa-subtitulo">
                    Universidad Provincial de Administración, Tecnología y Oficios · Salta
                </p>

                <div className="mapa-frame-wrapper">
                    <iframe
                        title="Mapa de UPATecO"
                        src="https://www.google.com/maps?q=UPATecO+Salta&output=embed"
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                </div>
            </section>
        </main>
    );
}

export default MapaUpateco;
