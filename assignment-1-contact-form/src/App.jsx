import { useState } from "react";

function App() {
  const startForm = {
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    priority: "",
    terms: false,
    newsletter: false
  };

  const [form, setForm] = useState(startForm);
  const [success, setSuccess] = useState("");

  const validateField = (name, value) => {
    if (name === "fullName") {
      if (value.trim().length < 3) return "Full name must be at least 3 characters";
      if (value.trim().length > 50) return "Full name must be below 50 characters";
    }
    if (name === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email";
      if (!value.endsWith("@company.com")) return "Email must end with company.com";
    }
    if (name === "phone") {
      if (!/^\+91-[0-9]{5}-[0-9]{5}$/.test(value)) return "Phone format must be +91-XXXXX-XXXXX";
    }
    if (name === "subject") {
      if (value.trim().length < 5) return "Subject must be at least 5 characters";
      if (value.trim().length > 100) return "Subject must be below 100 characters";
    }
    if (name === "message") {
      if (value.trim().length < 20) return "Message must be at least 20 characters";
      if (value.trim().length > 500) return "Message must be below 500 characters";
    }
    if (name === "priority") {
      if (value === "") return "Select priority";
    }
    if (name === "terms") {
      if (!value) return "You must agree to terms";
    }
    return "";
  };

  const errors = {};

  Object.keys(form).forEach((name) => {
    const error = validateField(name, form[name]);
    if (error) errors[name] = error;
  });

  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [name]: value });
    setSuccess("");
  };

  const getClass = (name) => {
    if (form[name] === "" || form[name] === false) return "";
    return errors[name] ? "invalid" : "valid";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    setSuccess("Form submitted successfully");
    setForm(startForm);
  };

  return (
    <div className="page">
      <form className="form" onSubmit={handleSubmit}>
        <h1>Contact Form</h1>
        {success && <p className="success">{success}</p>}

        <div className="form-group">
          <label>Full Name</label>
          <input name="fullName" value={form.fullName} onChange={handleChange} className={getClass("fullName")} />
          {errors.fullName && <p className="error">{errors.fullName}</p>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input name="email" value={form.email} onChange={handleChange} className={getClass("email")} />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91-98765-43210" className={getClass("phone")} />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label>Subject</label>
          <input name="subject" value={form.subject} onChange={handleChange} maxLength="100" className={getClass("subject")} />
          <span>{form.subject.length}/100</span>
          {errors.subject && <p className="error">{errors.subject}</p>}
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} maxLength="500" className={getClass("message")}></textarea>
          <span>{form.message.length}/500</span>
          {errors.message && <p className="error">{errors.message}</p>}
        </div>

        <div className="form-group">
          <label>Priority</label>
          <select name="priority" value={form.priority} onChange={handleChange} className={getClass("priority")}>
            <option value="">Select Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          {errors.priority && <p className="error">{errors.priority}</p>}
        </div>

        <label className="check">
          <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} />
          I agree to terms
        </label>
        {errors.terms && <p className="error">{errors.terms}</p>}

        <label className="check">
          <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} />
          Signup for newsletter
        </label>

        <button disabled={!isValid}>Submit</button>
      </form>
    </div>
  );
}

export default App;
