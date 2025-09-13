import "./HomeComponent.css";

export const HomeComponent = ({handleClick})=> {
    return (
        <section className="home" id="home">
            <div className="home__background__form background__form"></div>
            <div className="home__image__container">
                <img className="home__image" src="/images/home_image.png"/>
            </div>
            <div className="home__content__container">
                <h4 className="home__content__title">No vendemos magia. La traducimos</h4>
                <p className="home__content__text">Todo empezó con una tirada en una noche de tormenta. Desde entonces, supimos que las cartas no sólo hablan… a veces gritan</p>
                <button className="button home__content__button" onClick={handleClick}>Descubre el destino</button>
            </div>
        </section>
    )
}