
import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-container">
      <h1>Contact Us</h1>
      <p>Send us your message using the form below.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          required
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          required
        />

        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          rows="5"
          required
        />

        <button type="submit">Send Message</button>

        {submitted && (
          <p style={{ color: "green", marginTop: "15px" }}>
            Your message has been submitted successfully!
          </p>
        )}
      </form>
    </div>
  );
}

export default Contact;
