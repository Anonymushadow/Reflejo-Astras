import "./InvocationComponent.css";

export const InvocationComponent = () => {
    return (
        <section className="invocanos" id="invocanos">
            <div className="invocanos__container">
                <div className="invocanos__img__container">
                    <div className="invocanos__background__form background__form"></div>
                    <img className="invocanos__img" src="/images/contacts_image.png"/>
                </div>
                <div className="invocanos__form__container">
                    <form className="invocanos__form">
                        <input type="text" placeholder="Nombre" className="invocanos__form__input invocanos__form__input__name"/>
                        <input type="email" placeholder="Correo Electronico" className="invocanos__form__input invocanos__form__input__email"/>
                        <textarea className="invocanos__form__input invocanos__form__input__msg" placeholder="Mensaje"></textarea>
                        <input type="submit" value="Conecta con tu guía" className="button invocanos__button" />
                    </form>
                </div>
            </div>
        </section>
    )
}