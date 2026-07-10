import { FaWhatsapp } from "react-icons/fa";
import "../style/whatsapp.css";

function Whatsapp() {
  return (
    <a
      href="https://wa.me/923713727350?text=Assalam%20Alaikum%2C%20I%20want%20to%20know%20about%20your%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}

export default Whatsapp;