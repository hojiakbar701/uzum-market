import React, { useState } from "react";
import "./Navbar.css";
import { CiSearch } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { Link } from "react-router-dom";
import logo from "./span.icon__selected-before (2).png";
import uzum from "./div.middle-header-main-logo.png";
import katalog from "./div.catalog-icon_margin (1).png";
import union from "./union.png.png";
import margin from "./SVG_margin.png";
import { IoPersonOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";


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
      "",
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
      "Accesories",
      "Hats",
      "Beauty & Care",
      "Health",
      "Household Items",
      "Construction & Repair",
    ],
  },
};

function Navbar() {
  const [language, setLanguage] = useState("uzbek"); // default language

  const changeLanguage = (e) => {
    setLanguage(e.target.value);
  };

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
            <CiSearch style={{ background: "#F2F4F7",    }} className="ci" />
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
            <Link to={"/"} style={{textDecoration:"none"}} className="unions">{currentTexts.payment}</Link>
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
    </div>
  );
}

export default Navbar;
