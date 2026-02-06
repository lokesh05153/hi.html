import React from "react";
function PortfolioForm() {
  return (
    <div style={styles.body}>
      <div style={styles.formContainer}>
        <h2>Your Details</h2>

        <form>
          <label>Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Mobile Number</label>
          <input type="tel" placeholder="Enter your mobile number" required />

          <label>Your Projects</label>
          <textarea rows="4" placeholder="Describe your projects"></textarea>

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  body: {
    fontFamily: "Arial, sans-serif",
    background: "#f4f4f4",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "50px",
  },
  formContainer: {
    width: "350px",
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
  },
};

export default PortfolioForm;
