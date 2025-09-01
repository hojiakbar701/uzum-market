import React, { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../Footer/Footer";
import { CiSearch } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import savatcha from './div.slot.png'
import image1 from './image1.png'
import image2 from './image2.png'
import image3 from './image3.png'
import image4 from './image4.png'
import image5 from './image5.png'
import logo from "./span.icon__selected-before (2).png";
import uzum from "./div.middle-header-main-logo.png";
import katalog from "./div.catalog-icon_margin (1).png";
import union from "./union.png.png";
import margin from "./SVG_margin.png";
import { IoPersonOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";
const Electronik = [
    {
        id: 1,
        name: "Professional LED monitor Samsung,24', 27' T450F",
        discount: "2 988 000",
        price: "1 799 000",
        monthly: "215 880",
        label: "Aksiya",
        image: image1,
        isFavorite: true,
    },
    {
        id: 2,
        name: "Anker Life 2 Neo simsizquloqchinlari chuqur bosh va uzo…",
        discount: "1 089 000",
        price: "589 000 ",
        monthly: "70 680",
        label: "Aksiya",
        image: image2,
        isFavorite: true,
    },
    {
        id: 3,
        name: "Aqlli televizor Xiaomi Mi TV A2 55',50', 43', 32' Android TV, ekran…",
        discount: "4 238 000",
        price: "2 449 000",
        monthly: "293 880",
        label: "Aksiya",
        image: image3,
        isFavorite: true,
    },
    {
        id: 4,
        name: "Aqlli Yandex stansiya 2, Alisa bilan,1 yillik kafolat",
        discount: "2 699 000",
        price: "2 159 000",
        monthly: "259 080",
        label: "Aksiya",
        image: image4,
        isFavorite: false,
    },
    {
        id: 5,
        name: "Smartfon Honor X8b 8/128/256 GB,NFC, 2NanoSIM, ko'zni himoya…",
        discount: "4 782 000",
        price: "3 099 000",
        monthly: "371 880 ",
        label: "Aksiya",
        image: image5,
        isFavorite: true,
    },
];
const texts = {
    uzbek: {
        city: "Shahar: Toshkent",
        delivery: "Buyurtmangizni 1 kunda bepul yetkazib beramiz!",
        faq: "Savol-javoblar",
        orders: "Buyurtmalarim",
        searchPlaceholder: "Mahsulotlar va turkumlar izlash",
        katalog: "Katalog",
        login: "Kirish",
        selected: "Saralangan",
        cart: "Savatcha",
        payment: "Muddatli to'lov",
        categories: [
            "Elektronika",
            "Maishiy texnika",
            "Kiyim",
            "Poyabzallar",
            "Aksessuarlar",
            "Goʻzallik va parvarish",
            "Salomatlik",
            "Uy-roʻzgʻor buyumlari",
            "Qurilish va taʼmirlash",
        ],
    },
    russian: {
        city: "Город: Ташкент",
        delivery: "Мы доставим ваш заказ бесплатно за 1 день!",
        faq: "Вопросы-ответы",
        orders: "Мои заказы",
        katalog: "Каталог",
        searchPlaceholder: "Поиск товаров и категорий",
        login: "Войти",
        selected: "Избранное",
        cart: "Корзина",
        payment: "Удобный платеж",
        categories: [
            "Электроника",
            "Бытовая техника",
            "Одежда",
            "Обувь",
            "Аксессуары",
            "Красота и уход",
            "Здоровье",
            "Товары для дома",
            "Строительство и ремонт",
        ],
    },
    english: {
        city: "City: Tashkent",
        delivery: "We deliver your order free of charge within 1 day!",
        faq: "FAQ",
        orders: "My Orders",
        searchPlaceholder: "Search products and categories",
        katalog: "Katalog",
        login: "Login",
        selected: "Favorites",
        cart: "Cart",
        payment: "Installment Payment",
        categories: [
            "Electronics",
            "Home Appliances",
            "Clothing",
            "Footwear",
            "Accessories",
            "Beauty & Care",
            "Health",
            "Household Items",
            "Construction & Repair",
        ],
    },
};

const Saralanganlar = () => {
    const [language, setLanguage] = useState("uzbek"); // default language

    const changeLanguage = (e) => {
        setLanguage(e.target.value);
    };

    const [card, setCard] = useState(Electronik);


    const currentTexts = texts[language];
    return (
        <div className="Navbar">
            <div className="buyurtmalar">
                <div className="one">
                    <CiLocationOn />
                    <h1 className="h1">{currentTexts.city}</h1>
                    <p className="p_one">{currentTexts.delivery}</p>
                </div>
                <div className="first">
                    <p>{currentTexts.delivery}</p>
                </div>
                <div className="two">
                    <h2 className="h2_one">
                        {currentTexts.faq} {currentTexts.orders}
                    </h2>
                    <img className="ozb" src={logo} alt="" />
                    <select
                        style={{
                            border: "none",
                            width: "100px",
                            height: "30px",
                            background: "#8B8E99",
                            borderRadius: "5px",
                        }}
                        onChange={changeLanguage}
                    >
                        <option className="option"
                            style={{ border: "none", borderRadius: "5px" }}
                            value="uzbek"
                        >
                            O'zbekcha
                        </option>
                        <option value="russian">Russian</option>
                        <option value="english">English</option>
                    </select>
                </div>
            </div>

            <div className="katalog">
                <div className="katalogs">
                    <img src={uzum} alt="" />
                    <div className="imgs">
                        <img src={katalog} alt="" />
                        <h1>{currentTexts.katalog}</h1>
                    </div>
                    <div className="input">
                        <input
                            type="text"
                            className="in"
                            placeholder={currentTexts.searchPlaceholder}
                        />
                        <CiSearch style={{ background: "#F2F4F7", }} className="ci" />
                    </div>
                    <div className="kirish">
                        <div className="three">
                            <Link
                                style={{ textDecoration: "none", color: "black" }}
                                to={"/login"}
                            >
                                <IoPersonOutline
                                    style={{
                                        fontSize: "20px",
                                        marginRight: "15px",
                                        textDecoration: "none",
                                    }}
                                />
                                {currentTexts.login}
                            </Link>
                        </div>
                        <div className="thre">
                            <Link to={'/favorite'} style={{ fontWeight: "400",textDecoration:"none" }}>
                                <FaRegHeart style={{ marginRight: "15px", fontSize: "20px" }} />
                                {currentTexts.selected}
                            </Link>
                        </div>
                        <div className="thre">
                            <Link to={'/savat'} style={{ fontWeight: "400",textDecoration:"none" }}>
                                <IoCartOutline
                                    style={{ fontSize: "20px", marginRight: "15px" }}
                                />
                                {currentTexts.cart}
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="Mudattlitolov">
                    <div className="ps">
                        <img className="union" src={union} />
                        <Link to={"/"} style={{ textDecoration: "none" }} className="unions">{currentTexts.payment}</Link>
                        {currentTexts.categories.map((category, index) => (
                            <Link
                                style={{ textDecoration: "none" }}
                                smooth={true}
                                duration={500}
                                key={index}
                            >
                                {category}
                            </Link>
                        ))}
                    </div>
                    <div className="margin">
                        <h3>
                            Yana <img src={margin} />{" "}
                        </h3>
                    </div>
                </div>
            </div>
            <div style={{ width: "100%", height: "100vh", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <h1>Saralangalarga Xush kelib siz!</h1>
                <div
                    style={{
                        marginTop: "20px",
                        padding: "20px",
                        backgroundColor: "white",
                        width: "92.8%",
                        display: "flex",
                        flexDirection: "column",
                        marginLeft: "40px",
                        paddingLeft: "10px",
                        height: "600px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            gap: "20px",
                        }}
                    >
                        {card.map((Electronik) => (
                            <div
                                key={Electronik.id}
                                style={{
                                    borderRadius: "10px",
                                    padding: "10px",

                                    width: "240px",
                                    height: "460px ",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    marginTop: "20px",
                                    position: "relative",
                                }}
                            // onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                            // onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                            >
                                <img
                                    src={Electronik.image}
                                    alt={Electronik.name}
                                    style={{
                                        width: "100%",
                                        height: "300px",
                                        objectFit: "cover",
                                        marginBottom: "10px",
                                    }}
                                />
                                <h3
                                    style={{
                                        fontSize: "16px",
                                        margin: "5px 0",
                                        width: "200px",
                                        width: "250px",
                                    }}
                                >
                                    {Electronik.name}
                                </h3>
                                <div
                                    style={{
                                        width: "100%",
                                        height: "80px",
                                        display: "flex",
                                        flexDirection: "column",
                                        // alignItems: 'center',
                                        justifyContent: "center",
                                    }}
                                >
                                    <p
                                        style={{
                                            position: "relative",
                                            color: "#555",
                                            fontSize: "14px",
                                            background: "yellow",
                                            width: "130px",
                                            height: "20px",
                                            borderRadius: "10px",
                                        }}
                                    >
                                        {Electronik.monthly} so'm/oyiga
                                    </p>
                                    <del style={{ position: "absolute", marginTop: "10px" }}>
                                        {Electronik.discount} so'm
                                    </del>
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        <p style={{ color: "#333", fontWeight: "bold" }}>
                                            {Electronik.price} so'm
                                        </p>
                                        <img
                                            src={savatcha}
                                            style={{
                                                width: "40px",
                                                height: "40px",
                                                objectFit: "cover",
                                            }}
                                        />
                                    </div>
                                </div>
                                <button
                                    style={{
                                        width: "30px",
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "",
                                        fontSize: "20px",
                                        color: Electronik.isFavorite ? "red" : "gray",
                                        transition: "color 0.2s",
                                        position: "absolute",
                                        zIndex: "3",
                                        top: "0",
                                        marginLeft: "188px",
                                        marginTop: "10px",
                                    }}
                                >
                                    {Electronik.isFavorite ? "❤️" : "🤍"}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            < Footer />
        </div>
    )
}

export default Saralanganlar
