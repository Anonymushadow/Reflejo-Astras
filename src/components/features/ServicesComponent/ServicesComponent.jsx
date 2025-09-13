import "./ServicesComponent.css";

export const ServicesComponent = ({handleClick})=> {
    return (
        <section className="services" id="services">
            <div className="services__title__container">
                <h2 className="services__title">Nuestros Servicios</h2>
            </div>
            <div className="services__cards__container">
                <div className="services__card__wrapper">
                    <div className="services__background__form services__background__form_1 background__form"></div>
                    <div className="services__card">
                        <div className="services__card__img__container">
                            <img  className="services__card__img" src="/images/service_image.png"/>
                        </div>
                        <div className="services__card__data__container">
                            <h4 className="services__card__data__title">Leé tu destino</h4>
                            <p className="services__card__data__text">Tirada personalizada para que interpretes tu presente, destrabes el pasado y vislumbres caminos futuros</p>
                        </div>
                    </div>
                </div>

                <div className="services__card__wrapper">
                    <div className="services__background__form services__background__form_2 background__form"></div>
                    <div className="services__card">
                        <div className="services__card__img__container">
                            <img  className="services__card__img" src="/images/service_2_image.png"/>
                        </div>
                        <div className="services__card__data__container">
                            <h4 className="services__card__data__title">Tarot a tu medida</h4>
                            <p className="services__card__data__text">Diseñamos una baraja única con tu energía, símbolos y estilo.</p>
                        </div>
                    </div>
                </div>
                
                <div className="services__card__wrapper">
                    <div className="services__background__form services__background__form_3 background__form"></div>
                    <div className="services__card">
                        <div className="services__card__img__container">
                            <img  className="services__card__img" src="/images/service_3_image.png"/>
                        </div>
                        <div className="services__card__data__container">
                            <h4 className="services__card__data__title">Asesoría Espiritual</h4>
                            <p className="services__card__data__text">Te acompaño a conectar con tu intuición, crear tus rituales y potenciar tu práctica mística</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="services__button__container">
                <button className="services__button button" onClick={handleClick}>Invocanos</button>
            </div>
        </section>
    )
}