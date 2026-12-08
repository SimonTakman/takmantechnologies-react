import github from "../../icons/github-logo.svg";
import linkedin from "../../icons/linkedin.svg";
import email from "../../icons/email.svg";
import "./IconGrid.css";

// Base64-encoded and decoded only on click, so the address never appears as
// plain text in the HTML, the JS bundle or the rendered DOM for scrapers to harvest.
const ENCODED_EMAIL = "c2ltb24udGFrbWFuQHBlbGFnLmlv";

function openEmail() {
  window.location.href = `mailto:${atob(ENCODED_EMAIL)}`;
}

export default function IconGrid() {
  return (
    <div className="IconGrid">
      <a href="https://github.com/SimonTakman/">
        <img src={github} alt="github" />
      </a>
      <a href="https://linkedin.com/in/simontakman">
        <img src={linkedin} alt="linkedin" />
      </a>
      <button type="button" className="IconGrid-button" onClick={openEmail}>
        <img src={email} alt="email" />
      </button>
    </div>
  );
}
