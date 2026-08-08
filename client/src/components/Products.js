import "./Products.css";
import { FaLaptopCode, FaMobileAlt, FaPaintBrush, FaServer, FaShoppingCart, FaSearch } from "react-icons/fa";

function Products() {
  const products = [
    {
      id: 1,
      title: "Web Development",
      desc: "Modern websites using React & Node.js.",
      icon: <FaLaptopCode />,
    },
    {
      id: 2,
      title: "Mobile Apps",
      desc: "Android & iOS application development.",
      icon: <FaMobileAlt />,
    },
    {
      id: 3,
      title: "UI/UX Design",
      desc: "Modern and user-friendly designs.",
      icon: <FaPaintBrush />,
    },
    {
      id: 4,
      title: "Backend Development",
      desc: "Secure and scalable backend systems.",
      icon: <FaServer />,
    },
    {
      id: 5,
      title: "E-Commerce",
      desc: "Online store development solutions.",
      icon: <FaShoppingCart />,
    },
    {
      id: 6,
      title: "SEO Services",
      desc: "Improve your website ranking.",
      icon: <FaSearch />,
    },
  ];

  return (
    <section className="products-section">
      <h2>Our Products / Services</h2>

      <div className="products-container">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;