import "./Footer.css";

export const Footer = ()=> {
    return (
        <footer className="footer">
            <p className="footer__text">
                El universo habla… sólo hay que saber escuchar
            </p>

            <p className="footer__legal__credits">
                Sitio diseñado y desarrollado por <a className="footer__legal__credits__link" href="https://deathwolfcompany.com.ar/" target="_blank" data-text="Death Wolf Company">Death Wolf Company</a>.
            </p>

            <p className="footer__rights">
                © 2025 <span>Death Wolf Company</span>. Todas las cartas están echadas, pero los derechos siguen reservados.
            </p>
        </footer>
    )
}