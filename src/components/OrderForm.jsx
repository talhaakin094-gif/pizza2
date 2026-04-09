import { useState } from "react";
import axios from "axios"
import ExtrasList from "./ExtrasList";
import { useNavigate } from "react-router-dom";

export default function OrderForm() {
  const [extras, setExtras] = useState([]);
  const [size, setSize] = useState("");
  const [dough, setDough] = useState("");
  const [note, setNote] = useState("");
  const [quantity, setQuantity] = useState(1)
  const [name, setName] = useState("");
  
  const pizzaData = {
    title: "Position Absolute Acı Pizza",
    description: "Frontend Dev olarak hala position:absolute kullanıyorsan bu çok acı pizza tam sana göre. Pizza, domates, peynir ve genellikle çeşitli diğer malzemelerle kaplanmış, daha sonra geleneksel olarak odun ateşinde bir fırında yüksek sıcaklıkta pişirilen, genellikle yuvarlak, düzleştirilmiş mayalı buğday bazlı hamurdan oluşan İtalyan kökenli lezzetli bir yemektir. Küçük bir pizzaya bazen pizzetta denir",
    basePrice: 85.5,
  };
  /* artış azalış butonu */
  const increase = () => setQuantity(quantity + 1);
  const decrease = () => {
   if (quantity > 1) {
    setQuantity(quantity - 1);
   }
  };
  /* fiyatlandırma */
  const doughPrice = dough === "orta" ? 10 : dough === "kalin" ? 20 : 0;
  const sizePrice = size === "medium" ? 10 : size === "large" ? 20 : 0;
  const extrasPrice = extras.length * 5;
  const totalPrice = (pizzaData.basePrice + sizePrice + extrasPrice + doughPrice) * quantity
  /* validasyon */
  const isNameValid = name.length >= 3;
  const isSizeValid = size !== "";
  const isDoughValid = dough !== "";
  const isFormValid = isNameValid && isSizeValid && isDoughValid;
  /* handleSubmit */
  const handleSubmit = async (e) => {
  e.preventDefault()  
  if (!isFormValid) return;
  const orderData = {
    isim: name,
    boyut: size,
    hamur: dough,
    malzemeler: extras,
    not: note,
    adet: quantity,
    fiyat: totalPrice,
  };
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("SİPARİŞ BAŞARILI:", {
      ...orderData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    });
    navigate("/success", {state: orderData})
  } catch (error) {
     console.log("HATA:", error.response?.data || error.message);
    }
  };
  /* 404 hatası sebebiyle bu yöntem denendi*/
  /* ..... */
  /* page geçişleri için navigate */
  const navigate = useNavigate()

  return (
  <section style={{maxWidth: "500px", margin: "40px auto", padding:"20px"}}>

    <div>
      <h3>İsim *</h3>
      <input style={{width: "100%", padding: "8px", marginTop: "10px"}}
        type="text"
        placeholder="İsminizi girin"
        value={name}
        onChange={(e) => setName(e.target.value)}
     />
    </div> 
    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px"}}>    
      <h2>{pizzaData.title}</h2>
      <p style={{ fontWeight: "bold" }}>{pizzaData.basePrice.toFixed(2)}₺</p>
    </div>  
    <p style={{ marginTop: "20px" }}>{pizzaData.description}</p>
    
    
    <div style={{ display: "flex", gap: "40px", marginTop: "20px" }}>
        {/* BOYUT */}    
        <div style={{ flex: 1, display:"flex", flexDirection: "column", gap: "8px", marginTop: "20px" }}>
        <h3>Boyut Seç</h3>
        <label style={{ display: "flex", gap: "6px" }}>
        <input
            type="radio"
            name="size"
            value="small"
            checked={size === "small"}
            onChange={(e) => setSize(e.target.value)}
        />
            Küçük
        </label>
        <label style={{ display: "flex", gap: "6px" }}>
        <input
            type="radio"
            name="size"
            value="medium"
            checked={size === "medium"}
            onChange={(e) => setSize(e.target.value)}
        />
            Orta
        </label>
        <label style={{ display: "flex", gap: "6px" }}>
        <input
            type="radio"
            name="size"
            value="large"
            checked={size === "large"}
            onChange={(e) => setSize(e.target.value)}
            />
            Büyük
        </label>
        </div>
        {/* HAMUR */}
        <div style={{ flex: 1, marginTop: "20px" }}>
            <h3>Hamur Seç *</h3>
            <select
                style={{ width: "100%", padding: "10px" }}
                value={dough}
                onChange={(e) => setDough(e.target.value)}
            >
                <option value="" disabled>
                Hamur Kalınlığı
                </option>
                <option value="ince">İnce</option>
                <option value="orta">Orta</option>
                <option value="kalin">Kalın</option>
            </select>
        </div>
    </div>

    <div style={{marginTop: "20px"}}>
    <ExtrasList 
        extras={[
            "Pepperoni",
            "Sosis",
            "Kanada Jambonu",
            "Tavuk Izgara",
            "Soğan",
            "Domates",
            "Mısır",
            "Sucuk",
            "Jalepeno",
            "Sarımsak",
            "Biber",
            "Ananas",
            "Kabak"
        ]}
        onChange={setExtras}
    /> 
    </div>
        
    <div style={{ marginTop: "20px" }}>
    <h3>Sipariş Notu</h3>
    <textarea style={{ width: "100%", padding: "10px", marginTop: "10px" }}
        placeholder="Siparişine eklemek istediğin bir not var mı?"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows="4"
    />
    </div>
    
    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px"}}>
        <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
            <button style={{ background: "#FDC913", border: "none", padding: "10px 15px", cursor: "pointer", borderRadius: "6px"}} onClick={decrease}>-</button>
            <span style={{ minWidth: "20px", textAlign: "center" }}>{quantity}</span>
            <button style={{ background: "#FDC913", border: "none", padding: "10px 15px", cursor: "pointer", borderRadius: "6px"}} onClick={increase}>+</button>
        </div>
        <h3 style={{ margin: 0 }}>Toplam: {totalPrice.toFixed(2)}₺</h3>
    </div>    
    <form onSubmit={handleSubmit}>
    <button type="submit" disabled={!isFormValid} style={{ background: isFormValid ? "#FDC913" : "gray", marginTop: "10px", cursor: isFormValid ? "pointer" : "not-allowed", width: "100%", padding: "12px" }}>
    SİPARİŞ VER
    </button>
    </form>


    
    
    
    
</section>
  );
}