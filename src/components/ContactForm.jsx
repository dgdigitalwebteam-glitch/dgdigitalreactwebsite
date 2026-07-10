import "../style/contact.css";

function ContactForm() {
  return (
    <section className="contact" data-aos="fade-up">
      <h2>Contact Us</h2>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <input type="text" placeholder="Subject" />

        <textarea
          rows="6"
          placeholder="Write your message..."
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default ContactForm;