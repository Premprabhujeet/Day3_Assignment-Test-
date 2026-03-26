// // src/components/LoginForm.jsx
import React, { useState } from 'react';
import styles from './LoginForm.module.css';

const LoginForm = () => {
  // State for form data
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showData, setShowData] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // NEW: For showing/hiding password
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setShowData(true);
  };
  
  // Handle reset
  const handleReset = () => {
    setUsername('');
    setPassword('');
    setShowData(false);
    setShowPassword(false); // Reset show password checkbox
  };
  
  return (
    <div className={styles.container}>
      <div className={styles.formBox}>
        <h2>Login Form</h2>
        
        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Username field */}
          <div className={styles.inputGroup}>
            <label>Username:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
            />
          </div>
          
          {/* Password field with show/hide toggle */}
          <div className={styles.inputGroup}>
            <label>Password:</label>
            <input
              type={showPassword ? "text" : "password"}  // Toggle between text and password
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          
          {/* Show Password Checkbox */}
          <div className={styles.checkboxGroup}>
            <input
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
              className={styles.checkbox}
            />
            <label htmlFor="showPassword" className={styles.checkboxLabel}>
              👁️ Show Password
            </label>
          </div>
          
          {/* Buttons */}
          <div className={styles.buttonGroup}>
            <button type="submit">Submit</button>
            <button type="button" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>
        
        {/* Show submitted data */}
        {showData && (
          <div className={styles.submittedData}>
            <h3>✅ Login Successful!</h3>
            <p><strong>Username:</strong> {username}</p>
            <p><strong>Password:</strong> {password}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginForm;


// import React, { useState } from 'react';
// import styles from './LoginForm.module.css';

// const LoginForm = () => {
//   // State for form data
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//     rememberMe: false
//   });
  
//   // State for submitted data
//   const [submittedData, setSubmittedData] = useState(null);
  
//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === 'checkbox' ? checked : value
//     });
//   };
  
//   // Handle form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmittedData(formData);
//     // Optional: Clear form after submission
//     // setFormData({ username: '', email: '', password: '', rememberMe: false });
//   };
  
//   // Handle reset
//   const handleReset = () => {
//     setFormData({
//       username: '',
//       email: '',
//       password: '',
//       rememberMe: false
//     });
//     setSubmittedData(null);
//   };
  
//   return (
//     <div className={styles.container}>
//       <div className={styles.formWrapper}>
//         <h2 className={styles.title}>Welcome Back</h2>
//         <p className={styles.subtitle}>Please login to your account</p>
        
//         <form onSubmit={handleSubmit} className={styles.form}>
//           <div className={styles.inputGroup}>
//             <label htmlFor="username" className={styles.label}>
//               Username
//             </label>
//             <input
//               type="text"
//               id="username"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               placeholder="Enter your username"
//               className={styles.input}
//               required
//             />
//           </div>
          
//           <div className={styles.inputGroup}>
//             <label htmlFor="email" className={styles.label}>
//               Email Address
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter your email"
//               className={styles.input}
//               required
//             />
//           </div>
          
//           <div className={styles.inputGroup}>
//             <label htmlFor="password" className={styles.label}>
//               Password
//             </label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Enter your password"
//               className={styles.input}
//               required
//             />
//           </div>
          
//           <div className={styles.checkboxGroup}>
//             <input
//               type="checkbox"
//               id="rememberMe"
//               name="rememberMe"
//               checked={formData.rememberMe}
//               onChange={handleChange}
//               className={styles.checkbox}
//             />
//             <label htmlFor="rememberMe" className={styles.checkboxLabel}>
//               Remember me
//             </label>
//           </div>
          
//           <div className={styles.buttonGroup}>
//             <button type="submit" className={styles.submitBtn}>
//               Sign In
//             </button>
//             <button type="button" onClick={handleReset} className={styles.resetBtn}>
//               Reset
//             </button>
//           </div>
//         </form>
        
//         {/* Display submitted data */}
//         {submittedData && (
//           <div className={styles.submittedData}>
//             <h3 className={styles.dataTitle}>✅ Form Submitted Successfully!</h3>
//             <div className={styles.dataCard}>
//               <div className={styles.dataRow}>
//                 <span className={styles.dataLabel}>Username:</span>
//                 <span className={styles.dataValue}>{submittedData.username}</span>
//               </div>
//               <div className={styles.dataRow}>
//                 <span className={styles.dataLabel}>Email:</span>
//                 <span className={styles.dataValue}>{submittedData.email}</span>
//               </div>
//               <div className={styles.dataRow}>
//                 <span className={styles.dataLabel}>Password:</span>
//                 <span className={styles.dataValue}>{"•".repeat(submittedData.password.length)}</span>
//               </div>
//               <div className={styles.dataRow}>
//                 <span className={styles.dataLabel}>Remember Me:</span>
//                 <span className={styles.dataValue}>
//                   {submittedData.rememberMe ? 'Yes' : 'No'}
//                 </span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LoginForm;



