import { useState } from "react";

function App() {
  const address = {
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: ""
  };

  const startForm = {
    shipping: address,
    billing: address,
    sameBilling: true,
    paymentMethod: "Credit Card",
    cardNumber: "",
    cvv: "",
    expiry: "",
    upi: "",
    wallet: ""
  };

  const [form, setForm] = useState(startForm);
  const [success, setSuccess] = useState("");

  const validateAddress = (data, type) => {
    const errors = {};
    if (data.fullName.trim().length < 3) errors[`${type}FullName`] = "Enter full name";
    if (!/^[0-9]{10}$/.test(data.phone)) errors[`${type}Phone`] = "Enter 10 digit phone number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors[`${type}Email`] = "Enter valid email";
    if (data.address.trim().length < 5) errors[`${type}Address`] = "Enter address";
    if (data.city.trim().length < 2) errors[`${type}City`] = "Enter city";
    if (!/^[1-9][0-9]{5}$/.test(data.pincode)) errors[`${type}Pincode`] = "Enter valid pincode";
    return errors;
  };

  const validatePayment = () => {
    const errors = {};
    if (form.paymentMethod === "Credit Card" || form.paymentMethod === "Debit Card") {
      if (!/^[0-9]{16}$/.test(form.cardNumber)) errors.cardNumber = "Enter 16 digit card number";
      if (!/^[0-9]{3}$/.test(form.cvv)) errors.cvv = "Enter 3 digit CVV";
      if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(form.expiry)) errors.expiry = "Use MM/YY format";
    }
    if (form.paymentMethod === "UPI") {
      if (!/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(form.upi)) errors.upi = "Enter valid UPI ID";
    }
    if (form.paymentMethod === "Wallet") {
      if (form.wallet === "") errors.wallet = "Select wallet";
    }
    return errors;
  };

  const errors = {
    ...validateAddress(form.shipping, "shipping"),
    ...(form.sameBilling ? {} : validateAddress(form.billing, "billing")),
    ...validatePayment()
  };

  const isValid = Object.keys(errors).length === 0;

  const changeAddress = (section, e) => {
    const name = e.target.name;
    const value = e.target.value;
    setForm({
      ...form,
      [section]: {
        ...form[section],
        [name]: value
      }
    });
    setSuccess("");
  };

  const changeInput = (e) => {
    const name = e.target.name;
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [name]: value });
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    console.log(form);
    setSuccess("Order placed!");
    setForm(startForm);
  };

  const addressFields = (section, title, type) => (
    <div className="section">
      <h2>{title}</h2>
      <div className="grid">
        <div className="field">
          <label>Full Name</label>
          <input name="fullName" value={form[section].fullName} onChange={(e) => changeAddress(section, e)} />
          {errors[`${type}FullName`] && <p>{errors[`${type}FullName`]}</p>}
        </div>
        <div className="field">
          <label>Phone</label>
          <input name="phone" value={form[section].phone} onChange={(e) => changeAddress(section, e)} />
          {errors[`${type}Phone`] && <p>{errors[`${type}Phone`]}</p>}
        </div>
        <div className="field">
          <label>Email</label>
          <input name="email" value={form[section].email} onChange={(e) => changeAddress(section, e)} />
          {errors[`${type}Email`] && <p>{errors[`${type}Email`]}</p>}
        </div>
        <div className="field">
          <label>Address</label>
          <input name="address" value={form[section].address} onChange={(e) => changeAddress(section, e)} />
          {errors[`${type}Address`] && <p>{errors[`${type}Address`]}</p>}
        </div>
        <div className="field">
          <label>City</label>
          <input name="city" value={form[section].city} onChange={(e) => changeAddress(section, e)} />
          {errors[`${type}City`] && <p>{errors[`${type}City`]}</p>}
        </div>
        <div className="field">
          <label>Pincode</label>
          <input name="pincode" value={form[section].pincode} onChange={(e) => changeAddress(section, e)} />
          {errors[`${type}Pincode`] && <p>{errors[`${type}Pincode`]}</p>}
        </div>
      </div>
    </div>
  );

  return (
    <div className="page">
      <form className="checkout" onSubmit={handleSubmit}>
        <div className="left">
          <h1>Checkout</h1>
          {success && <div className="success">{success}</div>}

          {addressFields("shipping", "Shipping Address", "shipping")}

          <label className="same">
            <input type="checkbox" name="sameBilling" checked={form.sameBilling} onChange={changeInput} />
            Use same address for billing
          </label>

          {!form.sameBilling && addressFields("billing", "Billing Address", "billing")}

          <div className="section">
            <h2>Payment Method</h2>
            <div className="methods">
              {["Credit Card", "Debit Card", "Wallet", "UPI"].map((method) => (
                <label key={method}>
                  <input type="radio" name="paymentMethod" value={method} checked={form.paymentMethod === method} onChange={changeInput} />
                  {method}
                </label>
              ))}
            </div>

            {(form.paymentMethod === "Credit Card" || form.paymentMethod === "Debit Card") && (
              <div className="grid">
                <div className="field">
                  <label>Card Number</label>
                  <input name="cardNumber" value={form.cardNumber} onChange={changeInput} />
                  {errors.cardNumber && <p>{errors.cardNumber}</p>}
                </div>
                <div className="field">
                  <label>CVV</label>
                  <input name="cvv" value={form.cvv} onChange={changeInput} />
                  {errors.cvv && <p>{errors.cvv}</p>}
                </div>
                <div className="field">
                  <label>Expiry</label>
                  <input name="expiry" value={form.expiry} onChange={changeInput} placeholder="MM/YY" />
                  {errors.expiry && <p>{errors.expiry}</p>}
                </div>
              </div>
            )}

            {form.paymentMethod === "UPI" && (
              <div className="field">
                <label>UPI ID</label>
                <input name="upi" value={form.upi} onChange={changeInput} />
                {errors.upi && <p>{errors.upi}</p>}
              </div>
            )}

            {form.paymentMethod === "Wallet" && (
              <div className="field">
                <label>Wallet</label>
                <select name="wallet" value={form.wallet} onChange={changeInput}>
                  <option value="">Select wallet</option>
                  <option value="Paytm">Paytm</option>
                  <option value="PhonePe">PhonePe</option>
                  <option value="Amazon Pay">Amazon Pay</option>
                </select>
                {errors.wallet && <p>{errors.wallet}</p>}
              </div>
            )}
          </div>
        </div>

        <div className="summary">
          <h2>Order Summary</h2>
          <div className="row">
            <span>Wireless Mouse</span>
            <b>799</b>
          </div>
          <div className="row">
            <span>Keyboard</span>
            <b>1299</b>
          </div>
          <div className="row">
            <span>Delivery</span>
            <b>49</b>
          </div>
          <hr />
          <div className="row total">
            <span>Total</span>
            <b>2147</b>
          </div>
          <button disabled={!isValid}>Place Order</button>
        </div>
      </form>
    </div>
  );
}

export default App;
