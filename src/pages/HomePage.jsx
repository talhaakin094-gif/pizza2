import banner from "../../images/iteration-1-images/home-banner.png";
import logo from "../../images/iteration-1-images/logo.svg";
import { useNavigate } from "react-router-dom";

import icon1 from "../../images/iteration-2-images/icons/1.svg";
import icon2 from "../../images/iteration-2-images/icons/2.svg";
import icon3 from "../../images/iteration-2-images/icons/3.svg";
import icon4 from "../../images/iteration-2-images/icons/4.svg";
import icon5 from "../../images/iteration-2-images/icons/5.svg";
import icon6 from "../../images/iteration-2-images/icons/6.svg";

import pizzaCard from "../../images/iteration-2-images/cta/kart-1.png";
import burgerCard from "../../images/iteration-2-images/cta/kart-2.png";
import courierCard from "../../images/iteration-2-images/cta/kart-3.png";

import pizza1 from "../../images/iteration-2-images/pictures/food-1.png";
import pizza2 from "../../images/iteration-2-images/pictures/food-2.png";
import burger from "../../images/iteration-2-images/pictures/food-3.png";

import insta1 from "../../images/iteration-2-images/footer/insta/li-0.png"
import insta2 from "../../images/iteration-2-images/footer/insta/li-1.png"
import insta3 from "../../images/iteration-2-images/footer/insta/li-2.png"
import insta4 from "../../images/iteration-2-images/footer/insta/li-3.png"
import insta5 from "../../images/iteration-2-images/footer/insta/li-4.png"
import insta6 from "../../images/iteration-2-images/footer/insta/li-5.png"
import icon7 from "../../images/iteration-2-images/footer/icons/icon-1.png";
import icon8 from "../../images/iteration-2-images/footer/icons/icon-2.png";
import icon9 from "../../images/iteration-2-images/footer/icons/icon-3.png";

export default function HomePage() {
    const navigate = useNavigate();

    return (
        <>
            {/* HERO */}
            <div className="hero"
                style={{
                    backgroundImage: `url(${banner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "100vh",
                    color: "white",
                    position: "relative",
                    width: "100%",
                }}
            >
                <img
                    src={logo}
                    alt="logo"
                    style={{
                        position: "absolute",
                        top: "20px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "200px",
                    }}
                />

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        height: "100%",
                        textAlign: "center",
                    }}
                >
                    <p style={{ color: "#FDC913", fontStyle: "italic" }}>
                        fırsatı kaçırma
                    </p>

                    <h1 style={{ fontSize: "48px" }}>
                        KOD ACIKTIRIR <br /> PIZZA, DOYURUR
                    </h1>

                    <button
                        onClick={() => navigate("/order")}
                        style={{
                            marginTop: "20px",
                            background: "#FDC913",
                            border: "none",
                            padding: "12px 24px",
                            borderRadius: "20px",
                            cursor: "pointer",
                        }}
                    >
                        ACIKTIM
                    </button>
                </div>
            </div>

            {/* ICONS */}
            <div
                style={{
                    background: "white",
                    display: "flex",
                    justifyContent: "center",
                    gap: "40px",
                    padding: "15px 0",
                    flexWrap: "wrap"
                }}
            >
                {[icon1, icon2, icon3, icon4, icon5, icon6].map((icon, i) => {
                    const texts = [
                        "YENİ! Kore",
                        "Pizza",
                        "Burger",
                        "Kızartmalar",
                        "Fast food",
                        "Gazlı içecek",
                    ];
                    return (
                        <div
                            key={i}
                            style={{ display: "flex", alignItems: "center", gap: "8px" }}
                        >
                            <img src={icon} width="24" />
                            <span>{texts[i]}</span>
                        </div>
                    );
                })}
            </div>

            {/* CARDS */}
            <div style={{ background: "#f5f5f5", padding: "40px 0" }}>
                <div className="main-grid"
                    style={{
                        maxWidth: "1080px",
                        margin: "20px auto",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "20px",
                        width: "100%"
                    }}
                >

                    {/* SOL */}
                    <div className="card" style={{ position: "relative" }}>
                        <img
                            src={pizzaCard}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block",
                            }}
                        />

                        {/* YAZI */}
                        <div
                            style={{
                                position: "absolute",
                                top: "30px",
                                left: "30px",
                                color: "white"
                            }}
                        >
                            <h2>Özel Lezzetus</h2>
                            <p>Position: Absolute Acı Burger</p>
                            <button onClick={() => navigate("/order")}>SİPARİŞ VER</button>
                        </div>
                    </div>


                    {/* SAĞ */}
                    <div className="right-cards"
                        style={{
                            display: "grid",
                            gridTemplateRows: "1fr 1fr",
                            gap: "20px",
                        }}
                    >

                        {/* ÜST */}
                        <div className="card" style={{ position: "relative" }}>
                            <img
                                src={burgerCard}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />

                            <div
                                style={{
                                    position: "absolute",
                                    top: "20px",
                                    left: "20px",
                                    color: "white"
                                }}
                            >
                                <h3>Hackathlon Burger Menü</h3>
                                <button onClick={() => navigate("/order")}>SİPARİŞ VER</button>
                            </div>
                        </div>

                        {/* ALT */}
                        <div className="card" style={{ position: "relative" }}>
                            <img
                                src={courierCard}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />

                            <div
                                style={{
                                    position: "absolute",
                                    top: "20px",
                                    left: "20px",
                                }}
                            >
                                <h3>Çoooook hızlı npm gibi kurye</h3>
                                <button onClick={() => navigate("/order")}>SİPARİŞ VER</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {/*......*/}
            {/* PRODUCTS SECTION */}
            <div className="products" style={{ background: "#f5f5f5", padding: "60px 0" }}>

                <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

                    <p style={{ color: "#CE2829", fontStyle: "italic", textAlign: "center" }}>
                        en çok paketlenen menüler
                    </p>

                    <h2 style={{ textAlign: "center", margin: "10px 0 30px" }}>
                        Acıktıran Kodlara Doyuran Lezzetler
                    </h2>

                    {/* ICON BAR */}
                    <div
                        style={{
                            maxWidth: "1200px",
                            margin: "30px auto",
                            padding: "10px 0",
                            display: "flex",
                            justifyContent: "center",
                            gap: "20px",
                            flexWrap: "wrap"
                        }}
                    >

                        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 22px", background: "#fff", borderRadius: "999px" }}>
                            <img src={icon1} width="20" />
                            <span>Ramen</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 22px", background: "#222", color: "white", borderRadius: "999px" }}>
                            <img src={icon2} width="20" />
                            <span>Pizza</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 22px", background: "#fff", borderRadius: "999px" }}>
                            <img src={icon3} width="20" />
                            <span>Burger</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 22px", background: "#fff", borderRadius: "999px" }}>
                            <img src={icon4} width="20" />
                            <span>French fries</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 22px", background: "#fff", borderRadius: "999px" }}>
                            <img src={icon5} width="20" />
                            <span>Fast food</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 22px", background: "#fff", borderRadius: "999px" }}>
                            <img src={icon6} width="20" />
                            <span>Soft drinks</span>
                        </div>

                    </div>

                    {/* PRODUCTS */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: "20px"
                        }}
                    >

                        <div style={{ background: "white", borderRadius: "12px", padding: "20px" }}>
                            <img src={pizza1} style={{ width: "100%", borderRadius: "8px" }} />
                            <h4 style={{ marginTop: "10px" }}>Terminal Pizza</h4>
                            <p style={{ color: "#777" }}>4.9 (200)</p>
                            <strong>60₺</strong>
                        </div>

                        <div onClick={() => navigate("/order")} style={{ background: "white", borderRadius: "12px", padding: "20px" }}>
                            <img src={pizza2} style={{ width: "100%", borderRadius: "8px" }} />
                            <h4 style={{ marginTop: "10px" }}>Position Absolute Acı Pizza</h4>
                            <p style={{ color: "#777" }}>4.9 (928)</p>
                            <strong>85₺</strong>
                        </div>

                        <div style={{ background: "white", borderRadius: "12px", padding: "20px" }}>
                            <img src={burger} style={{ width: "100%", borderRadius: "8px" }} />
                            <h4 style={{ marginTop: "10px" }}>useEffect Tavuklu Burger</h4>
                            <p style={{ color: "#777" }}>4.9 (462)</p>
                            <strong>75₺</strong>
                        </div>

                    </div>

                </div>
            </div>
            {/*....*/}
            {/*FOOTER*/}
            <div style={{ background: "#1c1c1c", color: "white", padding: "60px 0" }}>

                <div className="footer-grid"
                    style={{
                        maxWidth: "1200px",
                        margin: "0 auto",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr",
                        gap: "40px"
                    }}
                >

                    {/* SOL */}
                    <div>
                        <h2>Teknolojik Yemekler</h2>

                        <div style={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
                            <img src={icon7} width="20" />
                            <span>341 Londonderry Road, İstanbul Türkiye</span>
                        </div>

                        <div style={{ marginTop: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
                            <img src={icon8} width="20" />
                            <span>aciktim@teknolojikyemekler.com</span>
                        </div>

                        <div style={{ marginTop: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
                            <img src={icon9} width="20" />
                            <span>+90 216 123 45 67</span>
                        </div>
                    </div>

                    {/* ORTA */}
                    <div>
                        <h3>Sıcak Menuler</h3>

                        <ul style={{ marginTop: "20px", lineHeight: "2" }}>
                            <li>Terminal Pizza</li>
                            <li>5 Kişilik Hackathlon Pizza</li>
                            <li>useEffect Tavuklu Pizza</li>
                            <li>Beyaz Console Frosty</li>
                            <li>Testler Geçti Mutlu Burger</li>
                            <li>Position Absolute Acı Burger</li>
                        </ul>
                    </div>

                    {/* SAĞ */}
                    <div>
                        <h3>Instagram</h3>

                        <div
                            style={{
                                marginTop: "20px",
                                display: "grid",
                                gridTemplateColumns: "repeat(3, 1fr)",
                                gap: "10px"
                            }}
                        >
                            <img src={insta1} style={{ width: "100%" }} />
                            <img src={insta2} style={{ width: "100%" }} />
                            <img src={insta3} style={{ width: "100%" }} />
                            <img src={insta4} style={{ width: "100%" }} />
                            <img src={insta5} style={{ width: "100%" }} />
                            <img src={insta6} style={{ width: "100%" }} />
                        </div>
                    </div>

                </div>

                {/* ALT */}
                <div
                    style={{
                        borderTop: "1px solid #333",
                        marginTop: "40px",
                        paddingTop: "20px",
                        textAlign: "center",
                        color: "#aaa"
                    }}
                >
                    © 2023 Teknolojik Yemekler.
                </div>

            </div>


        </>
    );
}