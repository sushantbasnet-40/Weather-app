function Contact() {
  return (
    <div>
      <h1>Contact Us</h1>

      <form>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" required />

        <label htmlFor="email">Email:</label>
        <input type="email" id="email" required />

        <label htmlFor="message">Message:</label>
        <textarea id="message" rows="5" required />

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;