import React from "react";
import "./Footer.css";
import ins from './ins.png'
import tel from './tel.png'
import you from './you.png'
import fac from './fac.png'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-sections">
                <div>
                    <h4>Biz haqimizda</h4>
                    <ul>
                        <li>Topshirish punktlari</li>
                        <li>Vakansiyalar</li>
                    </ul>
                </div>
                <div>
                    <h4>Foydalanuvchilarga</h4>
                    <ul>
                        <li>Biz bilan bog‘lanish</li>
                        <li>Savol-Javob</li>
                    </ul>
                </div>
                <div>
                    <h4>Tadbirkorlarga</h4>
                    <ul>
                        <li>Uzumda soting</li>
                        <li>Sotuvchi kabinetiga kirish</li>
                    </ul>
                </div>
                <div>
                    <h4>Ilovani yuklab olish</h4>
                    <ul>
                        <li>AppStore</li>
                        <li>Google Play</li>
                    </ul>
                    <h4>Uzum ijtimoiy tarmoqlarda</h4>
                    <div className="social-icons">
                        <span><img src={ins} /></span>
                        <span><img src={tel} /></span>
                        <span><img src={you} /></span>
                        <span><img src={fac} /></span>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p className="p">Maxfiylik kelishuvi<p>Foydalanuvchi kelishuvi</p></p>
                <p>©2024e XK MCHJ «UZUM MARKET». STIR 309376127. Barcha huquqlar himoyalangan.</p>
            </div>
        </footer>
    );
};

export default Footer;



