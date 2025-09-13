import "./VisionComponent.css";

export const VisionComponent = ()=> {
    return (
        <section className="vision" id="vision">
            <div className="vision__container">
                <div className="vision__data__container">
                    <h3 className="vision__data__title">Nuestra Filosofía</h3>
                    <p className="vision__data__text">Nuestra filosofía es simple: el tarot es una herramienta de autoconocimiento. No creemos en predicciones vacías, sino en un camino hacia la comprensión profunda de uno mismo. Cada carta es una ventana a tu alma, y nuestra misión es guiarte a través de ella para que encuentres claridad, paz y dirección en tu vida. </p>
                </div>
                <div className="vision__img__container">
                    <img className="vision__img" src="/images/filosofy_image.png"/>
                </div>
                <div className="vision__data__popup__container">
                    <h3>El tarot no es magia, es un espejo que refleja lo que necesitas ver.</h3>
                </div>
            </div>
        </section>
    )
}