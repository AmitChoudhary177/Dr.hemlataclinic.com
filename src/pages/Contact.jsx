
import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: ""
  });

  const clinicPhone = "919518018198";
  const clinicEmail = "YOUR-CLINIC-GMAIL@gmail.com";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello Dr. Hemlata Clinic,

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Message: ${form.message}

I would like to enquire about an appointment.`;

    const whatsappURL =
      `https://wa.me/${clinicPhone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <span className="contact-label">WE ARE HERE TO HELP YOU</span>
        <h1>Contact <span>Our Clinic</span></h1>
        <p>
          Have questions about skin, hair or nail care?
          Get in touch with Dr. Hemlata Skin & Hair Clinic
          for appointment enquiries and consultation information.
        </p>
        <a href="#contact-form" className="contact-btn">
          BOOK AN APPOINTMENT
        </a>
      </section>

      <section className="contact-info-section">
        <div className="contact-info-heading">
          <span className="contact-label">GET IN TOUCH</span>
          <h2>We Would Love to <span>Hear From You</span></h2>
          <p>
            Connect with our clinic for appointment enquiries,
            treatment information and general assistance.
          </p>
        </div>

        <div className="contact-info-grid">

          <div className="contact-info-card">
            <div className="contact-icon">☎</div>
            <h3>Call Our Clinic</h3>
            <p>Speak with us for appointment enquiries.</p>
            <a href="tel:+919518018198">+91 95180 18198</a>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">✉</div>
            <h3>Email Us</h3>
            <p>Send your questions or appointment enquiries.</p>
            <a href={`mailto:${clinicEmail}`}>
              {clinicEmail}
            </a>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">⌖</div>
            <h3>Visit Our Clinic</h3>
            <p>Dr. Hemlata Skin & Hair Clinic</p>
            <span>Ateli Mandi, Haryana – 123021</span>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">◎</div>
            <h3>Our Website</h3>
            <p>Explore our clinic and services online.</p>
            <a
              href="https://drhemlatacliniccom.netlify.app/"
              target="_blank"
              rel="noreferrer"
            >
              Visit Website
            </a>
          </div>

        </div>
      </section>

      <section className="contact-form-section" id="contact-form">
        <div className="contact-form-info">
          <span className="contact-label">APPOINTMENT ENQUIRY</span>
          <h2>Let's Start Your <span>Care Journey</span></h2>
          <p>
            Fill out the enquiry form with your details.
            Our WhatsApp chat will open with your message,
            so you can send your appointment request directly.
          </p>

          <div className="contact-detail">
            <strong>Clinic Location</strong>
            <p>Ateli Mandi, Haryana – 123021</p>
          </div>

          <div className="contact-detail">
            <strong>Clinic Timings</strong>
            <p>Please contact the clinic to confirm timings.</p>
          </div>

          <div className="contact-detail">
            <strong>Instagram</strong>
            <a
              href="https://www.instagram.com/dr._hemlata_yadav/"
              target="_blank"
              rel="noreferrer"
            >
              @dr._hemlata_yadav
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send an Enquiry</h3>

          <label>Your Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your mobile number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <label>Interested Service</label>
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            required
          >
            <option value="">Select a service</option>
            <option>Skin Consultation</option>
            <option>Acne & Pimple Care</option>
            <option>Pigmentation Treatment</option>
            <option>Hair Fall Consultation</option>
            <option>Laser Treatments</option>
            <option>Hydra Facial</option>
            <option>Other Enquiry</option>
          </select>

          <label>Your Message</label>
          <textarea
            name="message"
            placeholder="Write your enquiry here..."
            rows="5"
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit" className="contact-submit">
            SEND ENQUIRY ON WHATSAPP →
          </button>

          <p className="contact-form-note">
            Your enquiry will open in WhatsApp for you to send.
          </p>
        </form>
      </section>

      <section className="contact-map-section">
        <span className="contact-label">FIND OUR CLINIC</span>
        <h2>Visit <span>Our Location</span></h2>
        <p>Ateli Mandi, Haryana – 123021</p>

        <div className="contact-map">
          <iframe
            title="Dr. Hemlata Clinic Location"
            src="https://maps.google.com/maps?q=Ateli%20Mandi%2C%20Haryana%20123021&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <a
          className="contact-map-link"
          href="https://www.google.com/maps/search/?api=1&query=Ateli+Mandi+Haryana+123021"
          target="_blank"
          rel="noreferrer"
        >
          OPEN LOCATION IN GOOGLE MAPS →
        </a>
      </section>

      <section className="contact-bottom">
        <h2>Your Skin & Hair Care Journey Starts Here</h2>
        <p>
          Contact Dr. Hemlata Skin & Hair Clinic for appointment
          enquiries and consultation information.
        </p>
        <a href="tel:+919518018198" className="contact-btn">
          CALL NOW
        </a>
      </section>

    </div>
  );
}
