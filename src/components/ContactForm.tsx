import { FormEvent, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import "./styles/ContactForm.css";

const EMAIL = "quintonndlovu161@gmail.com";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h4>Let's build something.</h4>
      <div className="contact-form-row">
        <label>
          <span>Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            data-cursor="disable"
            required
          />
        </label>
        <label>
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            data-cursor="disable"
            required
          />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          data-cursor="disable"
          required
        />
      </label>
      <button type="submit" data-cursor="disable">
        Send message <MdArrowOutward />
      </button>
    </form>
  );
};

export default ContactForm;
