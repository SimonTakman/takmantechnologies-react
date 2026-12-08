import "./Footer.css";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <div className="footer">
      <p className="footer-text">© {year} Takman Technologies AB | Org.nr 559206-8851</p>
    </div>
  );
}
