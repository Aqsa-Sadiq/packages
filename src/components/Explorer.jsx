import React, { useState } from "react";

const placesData = [
  { place: "Woman Viewing Northern Pakistan", type: "Scenic", days: "5 days", price: "₨80,000", img: "https://media.istockphoto.com/id/1319188329/photo/woman-looking-at-mountains-of-northern-pakistan-from-window-in-the-van.webp?a=1&b=1&s=612x612&w=0&k=20&c=8iz9ahbWswNmFGLKp81zQwMVfJ0aid1Pc3jUfI1640g=" },
  { place: "Skardu Adventure", type: "Mountain", days: "6 days", price: "₨77,000", img: "https://plus.unsplash.com/premium_photo-1697730198247-ed3c72ecf932?w=500&auto=format&fit=crop&q=60" },
  { place: "Naran Kaghan Trip", type: "Hill Station", days: "4 days", price: "₨52,500", img: "https://images.unsplash.com/photo-1736230132520-79086a2ef216?w=500&auto=format&fit=crop&q=60" },
  { place: "Murree Hills Getaway", type: "Hill Station", days: "3 days", price: "₨31,500", img: "https://images.unsplash.com/photo-1695197460386-74242dc9c0f7?w=500&auto=format&fit=crop&q=60" },
  { place: "Neelum Valley Escape", type: "Valley", days: "4 days", price: "₨56,000", img: "https://images.unsplash.com/photo-1722599556316-7873764fe301?w=500&auto=format&fit=crop&q=60" },
  { place: "Swat Malam Jabba Tour", type: "Hill Station", days: "3 days", price: "₨45,500", img: "https://images.unsplash.com/photo-1672915619138-108a218cfcd2?w=500&auto=format&fit=crop&q=60" },
  { place: "Fairy Meadows Trek", type: "Adventure", days: "5 days", price: "₨87,500", img: "https://images.unsplash.com/photo-1736230132473-8a14f157edc5?w=500&auto=format&fit=crop&q=60" },
  { place: "Gorakh Hill Camping", type: "Adventure", days: "2 days", price: "₨24,500", img: "https://images.unsplash.com/photo-1663076255593-f9c0980df45a?w=500&auto=format&fit=crop&q=60" },
  { place: "Islamabad City Tour", type: "City", days: "2 days", price: "₨28,000", img: "https://images.unsplash.com/photo-1608020932658-d0e19a69580b?w=500&auto=format&fit=crop&q=60" },
  { place: "Lahore Heritage Trip", type: "Historical", days: "2 days", price: "₨22,750", img: "https://images.unsplash.com/photo-1758714144057-aae0194dfde5?w=500&auto=format&fit=crop&q=60" },
  { place: "Karachi Sea View Tour", type: "Beach", days: "1 day", price: "₨14,000", img: "https://images.unsplash.com/photo-1696588654683-5d24a6b3872a?w=500&auto=format&fit=crop&q=60" },
  { place: "Gwadar Beach Trip", type: "Coast", days: "3 days", price: "₨49,000", img: "https://media.istockphoto.com/id/1185084209/photo/muine.webp?a=1&s=612x612&w=0&k=20&c=9oxgjE6JxZ99tb5I042YY1q10veYWvS8JUk8Bsm_DFk=" },
  { place: "Ranikot Fort Adventure", type: "Historical", days: "1 day", price: "₨17,500", img: "https://images.unsplash.com/photo-1668947277383-2bcc2d5fbe16?w=500&auto=format&fit=crop&q=60" },
  { place: "Cholistan Desert Safari", type: "Desert", days: "2 days", price: "₨38,500", img: "https://plus.unsplash.com/premium_photo-1673264933092-a795ddc9f11b?w=500&auto=format&fit=crop&q=60" },
  { place: "Ziarat Trip", type: "Hill Station", days: "2 days", price: "₨33,250", img: "https://images.unsplash.com/photo-1707548546525-30c8a32304c5?w=500&auto=format&fit=crop&q=60" },
  { place: "Kumrat Valley Tour", type: "Valley", days: "4 days", price: "₨59,500", img: "https://images.unsplash.com/photo-1723577434680-5f060c6a7e00?w=500&auto=format&fit=crop&q=60" },
  { place: "Khaplu Palace Visit", type: "Historical", days: "3 days", price: "₨52,500", img: "https://images.unsplash.com/photo-1658378078665-093bc55aaa55?w=500&auto=format&fit=crop&q=60" },
  { place: "K2 Base Camp Trek", type: "Mountain", days: "12 days", price: "₨210,000", img: "https://plus.unsplash.com/premium_photo-1723485618246-afd5f5830ea1?w=500&auto=format&fit=crop&q=60" },
  { place: "Shogran Siri Paye Tour", type: "Hill Station", days: "3 days", price: "₨45,500", img: "https://images.unsplash.com/photo-1728411963176-63aef3e865a6?w=500&auto=format&fit=crop&q=60" },
  { place: "Hingol National Park", type: "National Park", days: "2 days", price: "₨42,000", img: "https://images.unsplash.com/photo-1763102917342-15ba3b61a976?w=500&auto=format&fit=crop&q=60" },
  
];

export default function Explorer() {
  const [data] = useState(placesData);

  return (
    <section className="page container">
      <h2>Explorer</h2>
      

      <div
        className="grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {data.map((item) => (
          <div
            key={item.place}
            className="card"
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              src={item.img}
              alt={item.place}
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <div style={{ padding: "10px" }}>
              <strong>{item.place}</strong>
              <div>{item.days}</div>
              <div>{item.price}</div>
              <div style={{ marginTop: "5px", fontStyle: "italic" }}>{item.type}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
