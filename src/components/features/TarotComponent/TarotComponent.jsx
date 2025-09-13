import "./TarotComponent.css";

export const TarotComponent = ()=> {
    return (
        <section className="tarot" id="tarot">
            <h2 className="tarot__title">El Tarot como Camino</h2>
            <div className="tarot__container">
                <div className="tarot__image__container">
                    <div className="tarot__background__form background__form"></div>
                    <div className="tarot__image__box">
                        <img className="tarot__image" src="/images/tarot_image.png" alt="Tarot Image/"/>
                    </div>
                </div>
                <div className="tarot__text__container">
                    <div className="tarot__text__box">
                        <h4 className="tarot__text__title">¿Que es el Tarot?</h4>
                        <p className="tarot__text__content">El tarot no es solo un acto de adivinación, es un espejo que refleja nuestra alma. Al leer las cartas, te ayuda a descubrir lo que ya sabías, pero que nunca supiste poner en palabras</p>
                    </div>
                    <div className="tarot__text__box">
                        <h4 className="tarot__text__title">¿Como empezar?</h4>
                        <p className="tarot__text__content">Empezar con el tarot es un viaje de autodescubrimiento. No se trata de predecir el futuro, sino de comprender el presente y explorar lo que hay dentro de ti. Cada carta es una pista que te ayuda a conectar con tu intuición y encontrar respuestas que ya están en tu interior. Solo hay que estar listo para escuchar lo que las cartas tienen para decirte</p>
                    </div>
                </div>
            </div>
        </section>
    )
}