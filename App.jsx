import { useState } from "react";
import { motion } from "framer-motion";

// ✅ Reusable Custom Hook
function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    console.log(`Input Changed -> ${name}:`, value);
  };

  const handleSubmit = (callback) => (e) => {
    e.preventDefault();
    console.log("Form Submitted with values:", values);
    callback(values);
  };

  const resetForm = () => setValues(initialValues);

  return { values, handleChange, handleSubmit, resetForm };
}

// ✅ Login Form Component
function StudentLoginForm() {
  const { values, handleChange, handleSubmit } = useForm({
    email: "",
    password: "",
  });

  const submitLogin = (data) => {
    console.log("Login Data:", data);
  };

  return (
    <div style={cardStyle}>
      <h2>Student Login</h2>
      <form onSubmit={handleSubmit(submitLogin)} style={formStyle}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={values.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

// ✅ Registration Form Component
function StudentRegistrationForm() {
  const { values, handleChange, handleSubmit } = useForm({
    name: "",
    email: "",
    password: "",
  });

  const submitRegister = (data) => {
    console.log("Registration Data:", data);
  };

  return (
    <div style={cardStyle}>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit(submitRegister)} style={formStyle}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={values.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={values.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

// ✅ Main App Component (Single File)
export default function App() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: "flex", gap: "20px", padding: "20px" }}
    >
      <StudentLoginForm />
      <StudentRegistrationForm />
    </motion.div>
  );
}

// Simple inline styles
const cardStyle = {
  border: "1px solid #ccc",
  borderRadius: "10px",
  padding: "15px",
  width: "300px",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};
