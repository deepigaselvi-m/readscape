import { FaEnvelope, FaArrowRight } from 'react-icons/fa';

function Contact() {
  return (
    <main className="contact-page">

      <section className="contact-header">
        <span className="eyebrow">GET IN TOUCH</span>

        <h1 className="serif">
          Every good conversation
          <br />
          <span>begins somewhere.</span>
        </h1>

        <p>
          Have a book recommendation, a thought to share,
          or simply want to talk about stories?
          I'd love to hear from you.
        </p>
      </section>

      <section className="contact-content container">

        <div className="contact-info">
          <span className="eyebrow">LET'S CONNECT</span>

          <h2 className="serif">
            A note from you
            <br />
            would be lovely.
          </h2>

          <p>
            The Reading Room is always open to new perspectives,
            thoughtful recommendations and conversations
            about literature.
          </p>

          <div className="contact-detail">
            <FaEnvelope />

            <div>
              <h3>Email</h3>
              <p>hello@thereadingroom.com</p>
            </div>
          </div>
        </div>

        <form className="contact-form">

          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              placeholder="What would you like to discuss?"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Write your message here..."
              required
            />
          </div>

          <button type="submit" className="primary-button">
            Send Message <FaArrowRight />
          </button>

          <p className="form-note">
            Message submission will be connected to the backend later.
          </p>

        </form>

      </section>

    </main>
  );
}

export default Contact;