
import { useState } from "react";

export default function ExtrasList({ extras, onChange }) {
  const [selected, setSelected] = useState([]);

  const handleChange = (item) => {
    let updated;

    if (selected.includes(item)) {
      updated = selected.filter((i) => i !== item);
    } else {
        if (selected.length >= 10) {
            alert("En fazla 10 malzeme seçebilirsin!")
            return
        }    
      updated = [...selected, item];
    }

    setSelected(updated);
    onChange(updated); // parent’a gönderiyoruz
  };

  return (
    <div className="extras-group">
      <h3 className="option-group-title">
        Ek Malzemeler <span className="required-star">*</span>
      </h3>

      <p className="extras-warning">
        En fazla 10 malzeme seçebilirsiniz. 5₺
      </p>

      <div className="extras-list" style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", columnGap: "40px", rowGap: "12px", marginTop: "10px", gridAutoFlow: "column", gridTemplateRows: "repeat(5, auto)"}}>
        {extras.map((item) => (
          <label key={item} className="extra-item" style={{ display: "flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap" }}>
            <input
              type="checkbox"
              checked={selected.includes(item)}
              onChange={() => handleChange(item)}
            />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
}

