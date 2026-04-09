import successImg from "../../images/iteration-2-images/cta/kart-1.png";
import logo from "../../images/iteration-1-images/logo.svg";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function SuccessPage() {

  const navigate = useNavigate();
  const location = useLocation();
  const data = location.state;

  return (
    <div
      style={{
        background: "#CE2829",
        minHeight: "100vh",
        color: "white",
        textAlign: "center",
        padding: "40px 20px",
        

      }}
    >

      {/* LOGO */}
      <img src={logo} style={{ width: "180px" }} />

      {/* TEXT */}
      <p style={{ marginTop: "30px", fontStyle: "italic", color: "#FDC913" }}>
        lezzetin yolda
      </p>

      <h1 style={{ marginTop: "10px", fontSize: "48px" }}>
        SİPARİŞİNİZ <br /> ALINDI
      </h1>

      {/* BOX */}
      <div
        style={{
          borderRadius: "12px",
          padding: "30px",
          maxWidth: "400px",
          margin: "40px auto"
        }}
      >
        <h3>{data?.isim}</h3>

        <p style={{ marginTop: "10px" }}>Boyut: {data?.boyut}</p>
        <p>Hamur: {data?.hamur}</p>

        <hr style={{ margin: "20px 0" }} />

        <p>Ekstra Malzemeler: {data?.malzemeler?.join(", ")}</p>

        <hr style={{ margin: "20px 0" }} />

        <strong>Toplam: {data?.fiyat}₺</strong>
      </div>

      {/* BUTTON */}
      <button
        onClick={() => navigate("/")}
        style={{
          background: "#FDC913",
          border: "none",
          padding: "12px 30px",
          borderRadius: "20px",
          cursor: "pointer"
        }}
      >
        Ana Sayfaya Dön
      </button>

    </div>
  );
}