import "./DatesComponent.css";

export const DatesComponent = ({handleClick})=> {
    const text = "No todas las fechas pesan igual.\nAlgunas cargan energía, otras abren portales. En ciertos días, las cartas hablan más claro, y el universo se alinea para que mires hacia adentro.\nExplorá con nosotros los momentos del año donde lo invisible se vuelve evidente.\nPorque el tarot no solo se lee… se siente en el tiempo.";

    return (
        <section className="dates" id="dates">
            <div className="dates__first__container">
                <div className="dates__first__container__title__container">
                    <h2 className="dates__first__container__title">Rituales de la Luna</h2>
                </div>
                <div className="dates__first__container__text__container">
                    <p className="dates__first__container__text">{text}</p>
                </div>
            </div>

            <div className="dates__second__container">
                <div className="dates__second__container__group">
                    <div className="dates__background__form background__form"></div>
                    <div className="dates__second__container__image__container">
                        <img className="dates__second__container__image" src="/images/dates_image.png" />
                    </div>
                </div>
                <div className="dates__second__container__data__container">
                    <h4 className="dates__second__container__data__title">Lo que viene, ya está escrito</h4>
                    <p className="dates__second__container__data__text">Las respuestas no están en el mañana. Están en tu forma de preguntar hoy.Porque el tarot no predice tu destino,  lo revela cuando dejás de temerle a la pregunta. ¿Estás listo para ver?</p>
                </div>
                <div className="dates__second__container__button__container">
                    <button className="dates__second__container__button button" onClick={handleClick}>Invocanos</button>
                </div>
            </div>
        </section>
    )
}