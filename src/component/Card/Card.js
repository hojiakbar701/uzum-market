import React, { useState } from "react";
import { FaAngleRight } from "react-icons/fa6";
import { AiOutlineUp } from "react-icons/ai";
import logo from "./div.slot.png";
import image1 from "./sunflower-oil.jpg";
import Footer from "../Footer/Footer";
import image2 from "./2.png";
import image3 from "./3.png";
import image4 from ".//4.png";
import image5 from "./5.png";
import image6 from "./6.png";
import image7 from "./7.png";
import image8 from "./8.png";
import image9 from "./9.png";
import image10 from "./10.png";
import image11 from "./11.png";
import image12 from "./12.png";
import image13 from "./13.png";
import image14 from "./14.png";
import image15 from "./15.png";
import image16 from "./16.png";
import image17 from "./17.png";
import "./Card.css";
import main from "./main.png";
import main2 from "./main2.png";
import image18 from "./18.png";
import image19 from "./19.png";
import image20 from "./20.png";
import image21 from "./imag/21.png";
import image22 from "./imag/22.png";
import image23 from "./imag/23.png";
import image24 from "./imag/24.png";
import image25 from "./imag/25.png";
import image26 from "./imag/26.png";
import image27 from "./imag/27.png";
import image28 from "./imag/28.png";
import image29 from "./imag/29.png";  
import image30 from "./imag/30.png";
import image31 from "./imag/31.png";
import image32 from "./imag/32.png";
import image33 from "./imag/33.png";
import image34 from "./imag/34.png";
import image35 from "./imag/35.png";
import image36 from "./imag/36.png";
import image37 from "./imag/37.png";
import image38 from "./imag/38.png";
import image39 from "./imag/39.png";
import image40 from "./imag/40.png";
import image41 from "./imag/41.png";
import image42 from "./imag/42.png";
import image43 from "./imag/43.png";
import image44 from "./imag/44.png";
import image45 from "./imag/45.png";
import image46 from "./imag/46.png";
import image47 from "./imag/47.png";
import image48 from "./imag/48.png";
import image49 from "./imag/49.png";
import image50 from "./imag/50.png";
import image51 from "./imag/51.png";
import image52 from "./imag/52.png";
import image53 from "./imag/53.png";
import image54 from "./imag/54.png";
import image55 from "./imag/55.png";
import image56 from "./imag/56.png";
import image57 from "./imag/57.png";
import image58 from "./imag/58.png";
import image59 from "./imag/59.png";
import image60 from "./imag/60.png";
import image61 from "./imag/61.png";
import image62 from "./imag/62.png";
import image63 from "./imag/63.png";
import image64 from "./imag/64.png";
import image65 from "./imag/65.png";
import image66 from "./imag/66.png";
import image67 from "./imag/67.png";
import image68 from "./imag/68.png";
import image69 from "./imag/69.png";
import image70 from "./imag/70.png";
import image71 from "./imag/71.png";
import image72 from "./imag/72.png";
import image73 from "./imag/73.png";
import image74 from "./imag/74.png";
import image75 from "./imag/75.png";
import image76 from "./imag/76.png";
import image77 from "./imag/77.png";
import image78 from "./imag/78.png";
import image79 from "./imag/79.png";
import image80 from "./imag/80.png";
import image81 from "./imag/81.png";
import image83 from "./imag/83.png";
import image84 from "./imag/84.png";
import image85 from "./imag/85.png";
import image86 from "./imag/86.png";
import image87 from "./imag/87.png";
import image88 from "./imag/88.png";
import image90 from "./imag/90.png";
import image91 from "./imag/91.png";
import image92 from "./imag/92.png";
import image93 from "./imag/93.png";
import image94 from "./imag/94.png";
import image95 from "./imag/95.png";
import image96 from "./imag/96.png";
import image97 from "./imag/97.png";
import image98 from "./imag/98.png";
import image99 from "./imag/99.png";
import image100 from "./imag/100.png";
import image101 from "./imag/101.png";
import image102 from "./imag/102.png";
import image103 from "./imag/103.png";
import image104 from "./imag/104.png";
import image105 from "./imag/105.png";
import image106 from "./imag/106.png";
import image107 from "./imag/107.png";
import image108 from "./imag/108.png";
import image109 from "./imag/109.png";
import image110 from "./imag/110.png";
import image111 from "./imag/111.png";
import image112 from "./imag/112.png";
import image113 from "./imag/113.png";
import image114 from "./imag/114.png";
import image115 from "./imag/115.png";
import image116 from "./imag/116.png";
import image117 from "./imag/117.png";
import image118 from "./imag/118.png";
import image119 from "./imag/119.png";
import image120 from "./imag/120.png";
import image121 from "./imag/121.png";
import image122 from "./imag/122.png";
import image123 from "./imag/123.png";
import image124 from "./imag/124.png";
import image125 from "./imag/125.png";
import image126 from "./imag/126.png";
import image127 from "./imag/127.png";
import image128 from "./imag/128.png";

const products = [
  {
    id: 1,
    name: "Kungaboqar yog'i Olia tanlovi, 900 ml",
    discount: "15 000",
    price: "13 000",
    monthly: "1 560",
    label: "Eksklyuziv",
    image: image1,
    isFavorite: false,
  },
  {
    id: 2,
    name: "Smartfon Xiaomi Redmi Note 13, 6/128 GB, 8/128 GB, 8/256GB,…",
    discount: "3 010 000",
    price: "2 499 000",
    monthly: "299 800",
    label: "Aksiya",
    image: image2,
    isFavorite: true,
  },
  {
    id: 3,
    name: "Kir yuvish kukuni Oila tanlovi 'Ayoztazeligi', avtomat, 3 kg",
    discount: "57 000",
    price: "4 899 000",
    monthly: "4 920",
    label: "Aksiya",
    image: image3,
    isFavorite: false,
  },
  {
    id: 4,
    name: "Yangi tug'ilgan chaqaloqlar uchun tant bo'lagi 100% paxta",
    discount: "160 000",
    price: "99 000",
    monthly: "11 310",
    label: "Aksiya",
    image: image4,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Sdobnoe pechenye Zarqand Brownie cookies, 490 g",
    discount: "59 000",
    price: "36 000",
    monthly: "4 320",
    label: "Aksiya",
    image: image5,
    isFavorite: true,
  },
  {
    id: 6,
    name: "Televizor Samsung Crystal UHD 4K43', 50', 55', 65' CU7100 Smart TV",
    discount: "5 830 000",
    price: "4 899 000 ",
    monthly: "587 880",
    label: "Aksiya",
    image: image6,
    isFavorite: false,
  },
  {
    id: 7,
    name: "Avtomobil va uy uchun portativ,simsiz, kuchli JB- 107 changyutgic",
    price: "199 000",
    discount: "620 000",
    monthly: "23 880",
    label: "Aksiya",
    image: image7,
    isFavorite: true,
  },
  {
    id: 8,
    name: "Sumka shopper ayollar uchun, yelkama, charmdan, eko zamsh,…",
    price: "99 000",
    discount: "400 000",
    monthly: "11 880",
    label: "Aksiya",
    image: image8,
    isFavorite: false,
  },
  {
    id: 9,
    name: "Smartfon Xiaomi Redmi Note 13Pro, 8/256 ГБ, 12/512 ГБ, 6.67 ",
    price: "3 739 000",
    discount: "6 000 000",
    monthly: "448 860",
    label: "Aksiya",
    image: image9,
    isFavorite: false,
  },
  {
    id: 10,
    name: "Yostiqlar to'plami, bambukdan,gipoallergenli, ekologik toza, 70 ",
    discount: "197 000",
    price: "89 000",
    monthly: "10 680",
    label: "Aksiya",
    image: image10,
    isFavorite: false,
  },
  {
    id: 11,
    name: "Drel shurup buragich L-FINE,cho'tkasiz to'plam, 54 ta buyumdan",
    discount: "850 000",
    price: "599 000",
    monthly: "71 880",
    label: "Aksiya",
    image: image11,
    isFavorite: false,
  },
  {
    id: 12,
    name: "Erkaklar uchun krossovka Jomar.vitaly men 2201 black",
    discount: "687 000",
    price: "349 000",
    monthly: "41 890",
    label: "Aksiya",
    image: image12,
    isFavorite: false,
  },
  {
    id: 13,
    name: "Kir yuvish mashinasi BekoWSPE7612A, Inverter ProSmart, 7",
    discount: "4 570 000",
    price: "3 799 000",
    monthly: "10 680",
    label: "Aksiya",
    image: image13,
    isFavorite: false,
  },
  {
    id: 14,
    name: "Gazlangan ichimlik Pepsi, 1.5 litr",
    discount: "13 000",
    price: "12 000",
    monthly: "1 440",
    label: "Aksiya",
    image: image14,
    isFavorite: false,
  },
  {
    id: 15,
    name: "Casio F-91W Qo'l Soati, Elektrontablo, Budilnik, Sekundomer, LED…",
    discount: "420 000",
    price: "299 000",
    monthly: "35 880",
    label: "Aksiya",
    image: image15,
    isFavorite: false,
  },
  {
    id: 16,
    name: "Sport kostyumi o'g'il bolalar uchun DUDUKA TRENDS. To'plam Hudi…",
    discount: "388 000",
    price: "199 000",
    monthly: "23 880",
    label: "Aksiya",
    image: image16,
    isFavorite: false,
  },
  {
    id: 17,
    name: "Chanyutgich Artel VCB0316, 1600 Vt",
    discount: "999 000",
    price: "699 000",
    monthly: "83 880",
    label: "Aksiya",
    image: image17,
    isFavorite: false,
  },
  {
    id: 18,
    name: "Avtomobil monitorlari Teyes CC2L Plus 10.2/2+32 Gentra, Lasetti…",
    discount: "1 752 000",
    price: "1 190 000",
    monthly: "142 800",
    label: "Aksiya",
    image: image18,
    isFavorite: false,
  },
  {
    id: 19,
    name: "Shampun L'Oreal Paris Elseve, to'liq tiklanish 5, 250 ml",
    discount: "38 000",
    price: "27 000",
    monthly: "3 340",
    label: "Aksiya",
    image: image19,
    isFavorite: false,
  },
  {
    id: 20,
    name: "Tabiiy charmdan tayyorlangan etiklar, qishki, mex bilan, suv…",
    discount: "599 000",
    price: "299 000",
    monthly: "35 880",
    label: "Aksiya",
    image: image20,
    isFavorite: false,
  },
];
const Electronik = [
  {
    id: 1,
    name: "Professional LED monitor Samsung,24', 27' T450F",
    discount: "2 988 000",
    price: "1 799 000",
    monthly: "215 880",
    label: "Aksiya",
    image: image21,
    isFavorite: true,
  },
  {
    id: 2,
    name: "Anker Life 2 Neo simsizquloqchinlari chuqur bosh va uzo…",
    discount: "1 089 000",
    price: "589 000 ",
    monthly: "70 680",
    label: "Aksiya",
    image: image22,
    isFavorite: true,
  },
  {
    id: 3,
    name: "Aqlli televizor Xiaomi Mi TV A2 55',50', 43', 32' Android TV, ekran…",
    discount: "4 238 000",
    price: "2 449 000",
    monthly: "293 880",
    label: "Aksiya",
    image: image23,
    isFavorite: true,
  },
  {
    id: 4,
    name: "Aqlli Yandex stansiya 2, Alisa bilan,1 yillik kafolat",
    discount: "2 699 000",
    price: "2 159 000",
    monthly: "259 080",
    label: "Aksiya",
    image: image24,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Smartfon Honor X8b 8/128/256 GB,NFC, 2NanoSIM, ko'zni himoya…",
    discount: "4 782 000",
    price: "3 099 000",
    monthly: "371 880 ",
    label: "Aksiya",
    image: image25,
    isFavorite: true,
  },
];
const Oshxona = [
  {
    id: 1,
    name: "Mikroto'lqinli pech Goodwell GMF-2012W, Solo, 20 L",
    discount: "1 485 000",
    price: "889 000",
    monthly: "106 680",
    label: "Aksiya",
    image: image26,
    isFavorite: true,
  },
  {
    id: 2,
    name: "Sharbat chiqargich LAMO LM-J718S",
    discount: "1 485 000",
    price: "633 000 ",
    monthly: "75 960",
    label: "Aksiya",
    image: image27,
    isFavorite: true,
  },
  {
    id: 3,
    name: "Suv uchun kuler Sel 27, freon bilan sovutish",
    discount: "1 485 000",
    price: "1 127 000",
    monthly: "135 240 ",
    label: "Aksiya",
    image: image28,
    isFavorite: true,
  },
  {
    id: 4,
    name: "Maydalagich Chopper Sonifer SF-8107, 300 Vt, 1.8 litr",
    discount: "695 000",
    price: "435 000",
    monthly: "52 200",
    label: "Aksiya",
    image: image29,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Qo'l mikseri Haley HY-1636",
    monthly: "36 000 ",
    price: "300 000",
    label: "Aksiya",
    image: image30,
    isFavorite: true,
  },
];
const Muddatli = [
  {
    id: 11,
    name: "Drel shurup buragich L-FINE,cho'tkasiz to'plam, 54 ta buyumdan",
    discount: "850 000",
    price: "599 000",
    monthly: "71 880",
    label: "Aksiya",
    image: image11,
    isFavorite: false,
  },
  {
    id: 2,
    name: "Avtomobil monitorlari Teyes CC2LPlus 10.2/2+32 Gentra, Lasetti…",
    discount: "1 752 000",
    price: "1 190 000 ",
    monthly: "142 880",
    label: "Aksiya",
    image: image31,
    isFavorite: true,
  },
  {
    id: 3,
    name: "Avtomatik elektron qon bosimi o'lchagichi qon bosimini o'lchash…",
    discount: "450 000",
    price: "220 000",
    monthly: "135 240 ",
    label: "Aksiya",
    image: image32,
    isFavorite: true,
  },
  {
    id: 4,
    name: "Erkaklar sport to'plami, xudi shim bilan, qora",
    discount: "320 000",
    price: "195 000",
    monthly: "23 400",
    label: "Aksiya",
    image: image33,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Avtomobil videoregistrator-oyna orqani ko'rinish kamerasi bilan Ful…",
    discount: "300 000",
    monthly: "22 680 ",
    price: "189 000",
    label: "Aksiya",
    image: image34,
    isFavorite: true,
  },
];
const Issiqtexnika = [
  {
    id: 11,
    name: "Elektr isitgich, konvektor ARSHiA,2500 Vt, 3 isitish rejimi,…",
    discount: "670 000",
    price: "350 000",
    monthly: "42 800",
    label: "Aksiya",
    image: image35,
    isFavorite: false,
  },
  {
    id: 2,
    name: "Konditsioner TCL TAC - 12CHSD/YA 11 I Invertor, ten bilan",
    discount: "6 915 000",
    price: "4 494 000 ",
    monthly: "593 880",
    label: "Aksiya",
    image: image36,
    isFavorite: true,
  },
  {
    id: 3,
    name: "Havo tozalagich Avura iqlim kompleksi, isitish, namlash,…",
    discount: "2 400 000",
    price: "1 480 000",
    monthly: "177 600 ",
    label: "Aksiya",
    image: image37,
    isFavorite: true,
  },
  {
    id: 4,
    name: "Elektr konvektor DENZEL, XCE-1000, 230 В, 1000 Vt, X- shaklidag",
    discount: "862 000",
    price: "689 000",
    monthly: "82 680",
    label: "Aksiya",
    image: image38,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Standart panelli radiator AKFA,isitgich, balandligi 500 mm",
    discount: "1 110 000",
    monthly: "115 200 ",
    price: "960 000",
    label: "Aksiya",
    image: image39,
    isFavorite: true,
  },
];
const Uydan = [
  {
    id: 11,
    name: "Bug'doy  uni Melek, birinchi nav, 1kg",
    discount: "13 000",
    price: "9 000",
    monthly: "1 080",
    label: "Aksiya",
    image: image40,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Seld Za Rodinu, yog'da Atlantika tabiiy, 185 g`,
    discount: "10 000",
    price: "16 000 ",
    monthly: "1 920",
    label: "Aksiya",
    image: image41,
    isFavorite: true,
  },
  {
    id: 3,
    name: "Bug'doy uni oliy nav Алтын дан, 5kg",
    discount: "65 000",
    price: "62 000",
    monthly: "7 440 ",
    label: "Aksiya",
    image: image42,
    isFavorite: true,
  },
  {
    id: 4,
    name: "Kungaboqar yog'i Zolotaya semechka, 500 ml",
    discount: "14 000",
    price: "12 000",
    monthly: "1 440",
    label: "Aksiya",
    image: image43,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Javdar uni Алтын - Дан 95, 1 kg",
    discount: "22 000",
    monthly: "1 200 ",
    price: "10 000",
    label: "Aksiya",
    image: image44,
    isFavorite: true,
  },
];
const Snow = [
  {
    id: 11,
    name: "Peshonaga kiydiradigan fonar, harakat sensori va USB zaryadlas…",
    discount: "65 000",
    price: "32 000",
    monthly: "3 840",
    label: "Aksiya",
    image: image45,
    isFavorite: false,
  },
  {
    id: 2,
    name: `Vibro tayoqchalar qo'llar va qorin
mushaklari uchun, vibrostik, vibro…`,
    discount: "198 000",
    price: "129 000 ",
    monthly: "15 480",
    label: "Aksiya",
    image: image46,
    isFavorite: true,
  },
  {
    id: 3,
    name: "Bosh tasmasi , Headband , tennis , futbol va boshqa sport turlari…",
    discount: "55 000",
    price: "35 000",
    monthly: "4 200 ",
    label: "Aksiya",
    image: image47,
    isFavorite: true,
  },
  {
    id: 4,
    name: "Fitness to'pi, gimnastika, sikanlar bilan, 200 kg gacha, 75 sm",
    discount: "171 000",
    price: "97 000",
    monthly: "11 640",
    label: "Aksiya",
    image: image48,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Sport va raqs uchun tizzalar, voleybol basketboli uchun tizza…",
    discount: "290 000",
    monthly: "14 160 ",
    price: "118 000",
    label: "Aksiya",
    image: image49,
    isFavorite: true,
  },
];
const Cozyhouse = [
  {
    id: 1,
    name: "Dekorativ xushbo'y choy shamlari Tea Lights, yurak va doira…",
    discount: "85 000",
    price: "36 000",
    monthly: "4 320",
    label: "Aksiya",
    image: image50,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Vibro tayoqchalar qo'llar va qorin
mushaklari uchun, vibrostik, vibro…`,
    discount: "198 000",
    price: "129 000 ",
    monthly: "15 480",
    label: "Aksiya",
    image: image51,
    isFavorite: false,
  },
  {
    id: 3,
    name: "Ilgich plastik ko'p darajali rangli, shimlar, jinsi, taytlar, kamarlar,…",
    discount: "30 000",
    price: "12 000",
    monthly: "1 440",
    label: "Aksiya",
    image: image52,
    isFavorite: false,
  },
  {
    id: 4,
    name: "Ilgich tishli tashqi kiyim va shim uchun rangli plastik bardoshli 1…",
    discount: "10 000",
    price: "4 000",
    monthly: "480",
    label: "Aksiya",
    image: image53,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Blinnitsa tagi olmaydigan quymoq va blinchiklar uchun, cheti past…",
    discount: "220 000",
    monthly: "10 680 ",
    price: "89 000",
    label: "Aksiya",
    image: image54,
    isFavorite: true,
  },
];
const Beautyproducts = [
  {
    id: 11,
    name: "Yuz va tana uchun krem Чистая Линия, oziqlantiruvchi va…",
    discount: "22 000",
    price: "16 000",
    monthly: "1 920",
    label: "Aksiya",
    image: image55,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Soch uchun bo'yoq Garnier Color
Naturals, to'q kashtan, ton 3, 110 ml`,
    discount: "37 000",
    price: "25 000 ",
    monthly: "3 000",
    label: "Aksiya",
    image: image56,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Kipriklar uchun tush Eveline
Extension Volume Professional…`,
    discount: "54 000",
    price: "29 000",
    monthly: "3 440",
    label: "Aksiya",
    image: image57,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Yuz uchun skrab Garnier O'rik, 50
ml`,
    discount: "107 000",
    price: "42 000",
    monthly: "5 040",
    label: "Aksiya",
    image: image58,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Soch uchun sprey-mist Corl,
keratin va bug'doy oqsili bilan, 20…`,
    discount: "90 000",
    monthly: "5 400 ",
    price: "45 000",
    label: "Aksiya",
    image: image59,
    isFavorite: true,
  },
];
const Famous = [
  {
    id: 1,
    name: `Radio boshqariladigan o'yinchoq,
bolalar uchun mini dron, qo'l bilan…`,
    discount: "148 000",
    price: "69 000",
    monthly: "8 280",
    label: "Eksklyuziv",
    image: image60,
    isFavorite: false,
  },
  {
    id: 2,
    name: `G'ilof kiyimlarni saqlash uchun,
zamokda`,
    discount: "35 000",
    price: "17 000",
    monthly: "2 040",
    label: "Aksiya",
    image: image61,
    isFavorite: true,
  },
  {
    id: 3,
    name: `Soch uchun qisqich-qisqichbaqa,
kauchuk`,
    discount: "60 000",
    price: "10 000",
    monthly: "1 220",
    label: "Aksiya",
    image: image62,
    isFavorite: false,
  },
  {
    id: 4,
    name: "Sport sumkasi DreamTravel",
    discount: "500 000",
    price: "129 000",
    monthly: "15 480",
    label: "Aksiya",
    image: image63,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Idishlarni yuvish uchun gel Pegas, 1 kg",
    discount: "40 000",
    price: "22 000",
    monthly: "2 640",
    label: "Aksiya",
    image: image64,
    isFavorite: true,
  },
  {
    id: 6,
    name: `Bambuk qopqoqli va prujinali shisha
choynak`,
    discount: "179 000",
    price: "4 899 000 ",
    monthly: "6 600",
    label: "Aksiya",
    image: image65,
    isFavorite: false,
  },
  {
    id: 7,
    name: `Seld Za Rodinu, yog'da Atlantika
tabiiy, 185 g`,
    discount: "19 000",
    price: "16 000",
    monthly: "1 930",
    label: "Aksiya",
    image: image41,
    isFavorite: true,
  },
  {
    id: 8,
    name: `Tualet qog'ozi ushlagichi, o'z-
o'zidan yopishadigan`,
    discount: "99 000",
    price: "59 000",
    monthly: "7 880",
    label: "Aksiya",
    image: image66,
    isFavorite: false,
  },
  {
    id: 9,
    name: `Simsiz naushniklar Cat Ear
Bluetooth, bolalar uchun, yorqin…`,
    discount: "125 000",
    price: "69 000",
    monthly: "8 280",
    label: "Aksiya",
    image: image67,
    isFavorite: false,
  },
  {
    id: 10,
    name: `Radar detektori Neoline X-COP
7700S, avtomobil zaryadlash…`,
    discount: "3 500 000",
    price: "1 990 000",
    monthly: "239 680",
    label: "Aksiya",
    image: image68,
    isFavorite: false,
  },
  {
    id: 11,
    name: `Aralashma Nestogen 1 bolalar
uchun, 600 g`,
    discount: "68 000",
    price: "88 000",
    monthly: "10 560",
    label: "Aksiya",
    image: image69,
    isFavorite: false,
  },
  {
    id: 12,
    name: `Kir yuvish kukuni Persil Deep Clean,
Verneldan sarhillik, 3 kg`,
    discount: "90 000",
    price: "87 000",
    monthly: "10 440",
    label: "Aksiya",
    image: image70,
    isFavorite: false,
  },
  {
    id: 13,
    name: `Ployka gofre, uch to'qinli, soch
turmaklash uchun`,
    discount: "381 000",
    price: "155 000",
    monthly: "18 680",
    label: "Aksiya",
    image: image71,
    isFavorite: false,
  },
  {
    id: 14,
    name: `Bolalar uchun grafik LCD plansheti
rasm chizish uchun, stilusli,…`,
    discount: "50 000",
    price: "29 000",
    monthly: "3 480",
    label: "Aksiya",
    image: image72,
    isFavorite: false,
  },
  {
    id: 15,
    name: `Nabor kluch, asboblar to'plami
Rockforce RF-42022-5, 202…`,
    discount: "3 600 000",
    price: "3 060 000",
    monthly: "367 200",
    label: "Aksiya",
    image: image73,
    isFavorite: false,
  },
  {
    id: 16,
    name: `Kiyimlarni saqlash uchun
organayzer`,
    discount: "120 000",
    price: "63 000",
    monthly: "7 560",
    label: "Aksiya",
    image: image74,
    isFavorite: false,
  },
  {
    id: 17,
    name: `Oyoq oldidagi silikon tagliklar
shikastlanish qarshi`,
    discount: "45 000",
    price: "19 000",
    monthly: "2 280",
    label: "Aksiya",
    image: image75,
    isFavorite: false,
  },
  {
    id: 18,
    name: `Qizlar uchun soch rezinkalar
to'plami, choksiz, 100 dona`,
    discount: "30 000",
    price: "16 000",
    monthly: "1 920",
    label: "Aksiya",
    image: image76,
    isFavorite: false,
  },
  {
    id: 19,
    name: `Asboblar to'plami elektr burg'uli
ISMA-1095, qutida 95 dona`,
    discount: "768 000",
    price: "594 000",
    monthly: "71 280",
    label: "Aksiya",
    image: image77,
    isFavorite: false,
  },
  {
    id: 20,
    name: `Qo'lda sabzavot kesuvchi, 6 dan 1
gacha qirg'ich`,
    discount: "300 000",
    price: "119 000",
    monthly: "14 280",
    label: "Aksiya",
    image: image78,
    isFavorite: false,
  },
];
const Ustalarga = [
  {
    id: 1,
    name: `Perforator MK 02-26 2601`,
    discount: "1 000 000",
    price: "549 000",
    monthly: "65 880",
    label: "Aksiya",
    image: image79,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Shurupovert, Zarbali shurupovert,
shurup buragich, 24 qismdan ibor…`,
    discount: "450 000",
    price: "300 000 ",
    monthly: "30 000",
    label: "Aksiya",
    image: image80,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Shlangi dush boshi, qora, massaj,
suvni tejash, 1.5 m`,
    discount: "387 000",
    price: "109 000",
    monthly: "13 080",
    label: "Aksiya",
    image: image81,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Nabor kluch, asboblar to'plami
Rockforce RF-42022-5, 202…`,
    discount: "3 600 000",
    price: "3 060 000",
    monthly: "367 200",
    label: "Aksiya",
    image: image73,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Payvandlash ko'zoynaklari, himoya
xameleon, avtomatik qorayish bilan`,
    discount: "145 000",
    monthly: "10 800 ",
    price: "90 000",
    label: "Aksiya",
    image: image83,
    isFavorite: true,
  },
];
const Kiyimlar = [
  {
    id: 1,
    name: `Futbolka erkaklar uchun asosiy
Samo bir rangli`,
    discount: "49 000",
    price: "32 000",
    monthly: "3 840",
    label: "Aksiya",
    image: image84,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Erkaklar uchun sport shimlari,
kundalik`,
    discount: "195 000",
    price: "99 000 ",
    monthly: "11 880",
    label: "Aksiya",
    image: image85,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Ayollarning asosiy vodolazkasi,
kashmir, baland bo'yin, ayollar`,
    discount: "120 000",
    price: "79 000",
    monthly: "9 8 40",
    label: "Aksiya",
    image: image86,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Erkaklar hudisi`,
    discount: "150 000",
    price: "85 000",
    monthly: "10 200",
    label: "Aksiya",
    image: image87,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Vodolazka erkaklar uchun Trends,
izolyatsiya qilingan tomoq bilan`,
    discount: "420 000",
    monthly: "11 880 ",
    price: "99 000",
    label: "Aksiya",
    image: image88,
    isFavorite: true,
  },
];
const Books = [
  {
    id: 1,
    name: `Investitsiya va treydingda million
daromad, Nurmuhammad Ismoilov`,
    discount: "250 000",
    price: "199 000",
    monthly: "23 880",
    label: "Aksiya",
    image: image90,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Osnovy marketinga, Filip Kotler`,
    discount: "174 000",
    price: "139 000 ",
    monthly: "16 680",
    label: "Aksiya",
    image: image91,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Ubiystvo v "Vostochnom
ekspresse", Agata Kristi`,
    discount: "50 000",
    price: "40 000",
    monthly: "4 880",
    label: "Aksiya",
    image: image92,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Vecherinka v khellouin - Agata
Kristi`,
    discount: "50 000",
    price: "40 000",
    monthly: "4 800",
    label: "Aksiya",
    image: image93,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Yaponskiye svechi. Savdo.
Investitsiyalar, Stiv Nison`,
    discount: "150 000",
    monthly: "10 680 ",
    price: "89 000",
    label: "Aksiya",
    image: image94,
    isFavorite: true,
  },
];
const Shoes = [
  {
    id: 1,
    name: `Mo'ynali ayollar uchun yarim
poyabzal, issiq yarim poyabzal`,
    discount: "210 000",
    price: "89 000",
    monthly: "10 680",
    label: "Aksiya",
    image: image95,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Erkaklar etiklari, erkaklar qishki
krossovkalari`,
    discount: "270 000",
    price: "89 000 ",
    monthly: "16 680",
    label: "Aksiya",
    image: image96,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Ayollar uchun qishqi botinkalari,
uggi, mexli krossovka`,
    discount: "220 000",
    price: "99 000",
    monthly: "11 880",
    label: "Aksiya",
    image: image97,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Ayollar uchun kundalik
        krossovkalar, 36-41 o'lchamlar`,
    discount: "299 000",
    price: "179 000",
    monthly: "21 480",
    label: "Aksiya",
    image: image98,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Ayollar uchun krossovkalar, bahor-
kuz, 4 turdagi, 37-42 o'lchamda`,
    discount: "297 000",
    monthly: "17 880 ",
    price: "149 000",
    label: "Aksiya",
    image: image99,
    isFavorite: true,
  },
];
const Babyproduct = [
  {
    id: 1,
    name: `Yangi tug'ilgan chaqaloqlar uchun
kombinezon, paxtadan, qalpoqli`,
    discount: "184 000",
    price: "79 000",
    monthly: "9 480",
    label: "Aksiya",
    image: image101,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Bolalar tagliklari Huggies Classic 4,
7-18 kg, 14 dona`,
    discount: "31 000",
    price: "30 000 ",
    monthly: "3 600",
    label: "Aksiya",
    image: image100,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Tagliklar Huggies Classic 4, 7-18
kg, 687`,
    discount: "210 000",
    price: "141 000",
    monthly: "16 920",
    label: "Aksiya",
    image: image102,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Tagliklar Huggies Elite Soft 4, 8-14
kg, 19 dona`,
    discount: "109 000",
    price: "69 000",
    monthly: "8 280",
    label: "Aksiya",
    image: image103,
    isFavorite: false,
  },
  {
    id: 5,
    name: `O'g'il bolalar tagliklari Huggies Ultra
Comfort 4+, 10-16 kg, 17 dona`,
    discount: "67 000",
    monthly: "6 240 ",
    price: "52 000",
    label: "Aksiya",
    image: image104,
    isFavorite: true,
  },
];
const Hobbys = [
  {
    id: 1,
    name: `Organayzer munchoqlar to'plami
harflar, smayliklar bilan, 28 ta rang`,
    discount: "150 000",
    price: "40 000",
    monthly: "4 880",
    label: "Aksiya",
    image: image105,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Rasm chizish uchun to'plam
markerlar bilan qutida`,
    discount: "414 000",
    price: "252 000 ",
    monthly: "30 240",
    label: "Aksiya",
    image: image106,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Chizish uchun grafik plansheti 16",
12", 10.5", 10", 8.5", stilus bilan`,
    discount: "97 000",
    price: "20 000",
    monthly: "3 360",
    label: "Aksiya",
    image: image107,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Rasm chizish uchun to'plam, 208
buyumlar chamadonda, qizlar…`,
    discount: "280 000",
    price: "210 000",
    monthly: "25 200",
    label: "Aksiya",
    image: image108,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Kartalar K-POP "(G)I-DLE", 55 dona`,
    discount: "145 000",
    monthly: "6 600 ",
    price: "55 000",
    label: "Aksiya",
    image: image109,
    isFavorite: true,
  },
];
const Shoesproducts = [
  {
    id: 1,
    name: `Erkaklar krossovkalari FLO KINETIX`,
    discount: "499 000",
    price: "424 000",
    monthly: "50 880",
    label: "Aksiya",
    image: image110,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Ayollar botinkalari FLO KINETIX`,
    discount: "599 000",
    price: "509 000 ",
    monthly: "61 080",
    label: "Aksiya",
    image: image111,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Ayollar krossovkalari FLO KINETIX`,
    discount: "399 000",
    price: "339 000",
    monthly: "40 680",
    label: "Aksiya",
    image: image112,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Erkaklar botinkalari FLO KINETIX`,
    discount: "549 000",
    price: "466 000",
    monthly: "55 920",
    label: "Aksiya",
    image: image113,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Ayollar krossovkalari FLO PROSHOT`,
    discount: "399 000",
    monthly: "40 680 ",
    price: "339 000",
    label: "Aksiya",
    image: image114,
    isFavorite: true,
  },
];
const Homeassistants = [
  {
    id: 1,
    name: `Kir yuvish kukuni Tide Color
avtomat, 3 kg`,
    discount: "93 000",
    price: "70 000",
    monthly: "9 480",
    label: "Aksiya",
    image: image115,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Vileda Turbo Smart tozalash
to'plami shvabra va siqgichli chelak`,
    discount: "699 000",
    price: "499 000 ",
    monthly: "59 880",
    label: "Aksiya",
    image: image116,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Tozalash to'plami supurgi, polni
cho'tkasi, axlat qutisi, to'plamda 2…`,
    discount: "100 000",
    price: "49 000",
    monthly: "5 880",
    label: "Aksiya",
    image: image117,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Kiyim quritgich metall Millennium X-
Dry`,
    discount: "244 000",
    price: "136 000",
    monthly: "16 320",
    label: "Aksiya",
    image: image118,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Mikrofibrali salfetka Vileda
ActiFibre Soft, 1 dona`,
    discount: "55 000",
    monthly: "4 200 ",
    price: "35 000",
    label: "Aksiya",
    image: image119,
    isFavorite: true,
  },
];
const Newbrend = [
  {
    id: 1,
    name: `Ayollar uchun etiklar Calvin Klein
YW0YW00433 BEH`,
    discount: "4 723 000",
    price: "2 362 000",
    monthly: "283 440",
    label: "Aksiya",
    image: image120,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Ayollar kurtkasi Calvin Klein
J20J216884 XKF`,
    discount: "7 358 000",
    price: "3 679 000",
    monthly: "441 480",
    label: "Aksiya",
    image: image121,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Erkaklar krossovkalar Unisex New
Balance, MS327CTB`,
    discount: "1 492 000",
    price: "1 203 000",
    monthly: "144 360",
    label: "Aksiya",
    image: image122,
    isFavorite: false,
  },
  {
    id: 4,
    name: `Erkaklar krossovkalari New
Balance, Unisex, UXC72TD`,
    discount: "1 791 000 ",
    price: "1 445 000",
    monthly: "173 400",
    label: "Aksiya",
    image: image123,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Qizlar uchun libos Diva Kids
DVKID40`,
    discount: "139 000",
    monthly: "13 920 ",
    price: "116 000",
    label: "Aksiya",
    image: image124,
    isFavorite: true,
  },
];
const Family = [
  {
    id: 1,
    name: `Erkaklar kurtka, yengil, qishki`,
    discount: "395 000",
    price: "229 000",
    monthly: "27 480",
    label: "Aksiya",
    image: image125,
    isFavorite: true,
  },
  {
    id: 2,
    name: `Kurtka issiq Perfecto, holofiber
bilan to'ldirilgan, kuz-qish, demi-…`,
    discount: "500 000",
    price: "229 000",
    monthly: "27 480",
    label: "Aksiya",
    image: image126,
    isFavorite: false,
  },
  {
    id: 3,
    name: `Ayollarning asosiy vodolazkasi,
kashmir, baland bo'yin, ayollar`,
    discount: "120 000",
    price: "79 000",
    monthly: "9 840",
    label: "Aksiya",
    image: image86,
    isFavorite: false,
  },

  {
    id: 4,
    name: `Ayollar va qizlar uchun vodolazka
Ramonso, kuz, qish va bahor…`,
    discount: "172 000 ",
    price: "79 000",
    monthly: "9 480",
    label: "Aksiya",
    image: image127,
    isFavorite: false,
  },
  {
    id: 5,
    name: `Svitshot komplekt shimi bilan,
ayollar uchun`,
    discount: "180 000",
    monthly: "18 000 ",
    price: "150 000",
    label: "Aksiya",
    image: image128,
    isFavorite: true,
  },
];

const Card = () => {
  const [items, setItems] = useState(products);
  const [card, setCard] = useState(Electronik);
  const [oshxona, setOshxona] = useState(Oshxona);
  const [muddatli, setMuddatli] = useState(Muddatli);
  const [issiqtexnika, setIssiqtexnika] = useState(Issiqtexnika);
  const [uydan, setUydan] = useState(Uydan);
  const [snow, setSnow] = useState(Snow);
  const [cozyhouse, setCozyhouse] = useState(Cozyhouse);
  const [beautyproducts, setBeautyproducts] = useState(Beautyproducts);
  const [famous, setFamous] = useState(Famous);
  const [ustala, setUstala] = useState(Ustalarga);
  const [kiyim, setKiyim] = useState(Kiyimlar);
  const [books, setBook] = useState(Books);
  const [shoes, setShoes] = useState(Shoes);
  const [babyproduct, setBabyproduct] = useState(Babyproduct);
  const [hobbys, setHobbys] = useState(Hobbys);
  const [shoesproducts, setShoesproduct] = useState(Shoesproducts);
  const [homeassistants, setHomeaasistants] = useState(Homeassistants);
  const [newbrend, setNewbrend] = useState(Newbrend);
  const [family, setFamily] = useState(Family);

  return (
    <>
      <div
        style={{
          marginTop: "50px",
          padding: "20px",
          backgroundColor: "white",
          width: "92.8%",
          display: "flex",
          flexDirection: "column",
          marginLeft: "40px",
          paddingLeft: "10px",
          height: "2253px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1 style={{ marginBottom: "20px", marginLeft: "20px" }}>
            Arzon narxlar <FaAngleRight />
          </h1>
          
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {items.map((product) => (
            <div
              key={product.id}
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
                src={product.image}
                alt={product.name}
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
                {product.name}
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
                  {product.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "10px" }}>
                  {product.discount} so'm
                </del>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {product.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: product.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {product.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
        <button className="bnnn">Yana koʻrsatish 20</button>
      </div>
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
            alignItems: "center",
            // justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "50px",
              fontFamily: "sans-serif",
            }}
          >
            Electronika <FaAngleRight />
          </h1>
        </div>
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
                    src={logo}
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Oshxona uchun texnika <FaAngleRight />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {oshxona.map((oshxona) => (
            <div
              key={oshxona.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={oshxona.image}
                alt={oshxona.name}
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
                {oshxona.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {oshxona.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {oshxona.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {oshxona.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: oshxona.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {oshxona.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="main">
        <img src={main} />
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            {" "}
            Muddatli tol'ov <FaAngleRight />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {muddatli.map((muddatli) => (
            <div
              key={muddatli.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={muddatli.image}
                alt={muddatli.name}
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
                {muddatli.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {muddatli.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {muddatli.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {muddatli.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: muddatli.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {muddatli.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="main">
        <img src={main2} />
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Issiq texnika <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {issiqtexnika.map((issiqtexnika) => (
            <div
              key={issiqtexnika.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={issiqtexnika.image}
                alt={issiqtexnika.name}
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
                {issiqtexnika.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {issiqtexnika.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {issiqtexnika.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {issiqtexnika.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: issiqtexnika.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {issiqtexnika.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Uydan chiqmasdan ro'zg'or{" "}
            <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {uydan.map((uydan) => (
            <div
              key={uydan.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={uydan.image}
                alt={uydan.name}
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
                {uydan.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {uydan.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {uydan.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {uydan.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: uydan.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {uydan.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
      `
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Qishki dam <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {snow.map((snow) => (
            <div
              key={snow.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={snow.image}
                alt={snow.name}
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
                {snow.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {snow.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {snow.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {snow.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: snow.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {snow.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            {" "}
            Shinam uy <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {cozyhouse.map((cozyhouse) => (
            <div
              key={cozyhouse.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={cozyhouse.image}
                alt={cozyhouse.name}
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
                {cozyhouse.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {cozyhouse.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {cozyhouse.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {cozyhouse.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: cozyhouse.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {cozyhouse.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Go'zallik vositalari <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {beautyproducts.map((beautyproducts) => (
            <div
              key={beautyproducts.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={beautyproducts.image}
                alt={beautyproducts.name}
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
                {beautyproducts.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {beautyproducts.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {beautyproducts.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {beautyproducts.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: beautyproducts.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {beautyproducts.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          marginTop: "50px",
          padding: "20px",
          backgroundColor: "white",
          width: "92.8%",
          display: "flex",
          flexDirection: "column",
          marginLeft: "40px",
          paddingLeft: "10px",
          height: "2253px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1 style={{ marginBottom: "20px", marginLeft: "20px" }}>
            Mashhur <FaAngleRight />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {famous.map((famous) => (
            <div
              key={famous.id}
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
                src={famous.image}
                alt={famous.name}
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
                  width: "210px",
                  width: "250px",
                }}
              >
                {famous.name}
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
                  {famous.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "10px" }}>
                  {famous.discount} so'm
                </del>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {famous.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  justifyContent: "center",
                  fontSize: "20px",
                  color: famous.favorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "205px",
                  marginTop: "7px",
                }}
                // onClick={toggleFavorite}
              >
                {famous.favorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
        <button className="bnnn">Yana koʻrsatish 20</button>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Qurilish va ta'mirlash{" "}
            <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {ustala.map((ustala) => (
            <div
              key={ustala.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={ustala.image}
                alt={ustala.name}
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
                {ustala.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {ustala.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {ustala.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {ustala.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: ustala.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {ustala.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Hammasi 99k gacha <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {kiyim.map((kiyim) => (
            <div
              key={kiyim.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={kiyim.image}
                alt={kiyim.name}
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
                {kiyim.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {kiyim.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {kiyim.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {kiyim.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: kiyim.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {kiyim.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Yangi yıl-yangi bilimlar{" "}
            <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {books.map((books) => (
            <div
              key={books.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={books.image}
                alt={books.name}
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
                {books.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {books.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {books.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {books.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: books.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {books.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Butun oila uchun oyoq kiyim{" "}
            <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {shoes.map((shoes) => (
            <div
              key={shoes.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={shoes.image}
                alt={shoes.name}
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
                {shoes.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {shoes.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {shoes.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {shoes.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: shoes.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {shoes.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Bolalar uchun tovalar <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {babyproduct.map((babyproduct) => (
            <div
              key={babyproduct.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={babyproduct.image}
                alt={babyproduct.name}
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
                {babyproduct.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {babyproduct.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {babyproduct.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {babyproduct.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: babyproduct.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {babyproduct.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Xobbi va ijodkorlik <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {hobbys.map((hobbys) => (
            <div
              key={hobbys.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={hobbys.image}
                alt={hobbys.name}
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
                {hobbys.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {hobbys.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {hobbys.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {hobbys.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: hobbys.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {hobbys.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Flo turk oyoq kiyimi <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {shoesproducts.map((shoesproducts) => (
            <div
              key={shoesproducts.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={shoesproducts.image}
                alt={shoesproducts.name}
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
                {shoesproducts.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {shoesproducts.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {shoesproducts.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {shoesproducts.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: shoesproducts.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {shoesproducts.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            {" "}
            Uy yordmchilari <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {homeassistants.map((homeassistants) => (
            <div
              key={homeassistants.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={homeassistants.image}
                alt={homeassistants.name}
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
                {homeassistants.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {homeassistants.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {homeassistants.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {homeassistants.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: homeassistants.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {homeassistants.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Brendlar chegirmada
            <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {newbrend.map((newbrend) => (
            <div
              key={newbrend.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={newbrend.image}
                alt={newbrend.name}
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
                {newbrend.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {newbrend.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {newbrend.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {newbrend.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: newbrend.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {newbrend.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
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
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h1
            style={{
              marginBottom: "20px",
              marginLeft: "20px",
              fontSize: "30px",
              fontFamily: "sans-serif",
            }}
          >
            Butun oila uchun kiyimlar
            <FaAngleRight style={{ marginTop: "10px" }} />
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {family.map((family) => (
            <div
              key={family.id}
              style={{
                borderRadius: "10px",
                padding: "10px",

                width: "240px",
                height: "420px ",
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
                src={family.image}
                alt={family.name}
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
                {family.name}
              </h3>
              <div
                style={{
                  width: "100%",
                  height: "100px",

                  display: "flex",
                  flexDirection: "column",
                  // justifyContent: 'center'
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
                  {family.monthly} so'm/oyiga
                </p>
                <del style={{ position: "absolute", marginTop: "40px" }}>
                  {family.discount} so'm
                </del>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <p style={{ color: "#333", fontWeight: "bold" }}>
                    {family.price} so'm
                  </p>
                  <img
                    src={logo}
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
                  color: family.isFavorite ? "red" : "gray",
                  transition: "color 0.2s",
                  position: "absolute",
                  zIndex: "3",
                  top: "0",
                  marginLeft: "188px",
                  marginTop: "10px",
                }}
              >
                {family.isFavorite ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Card;
