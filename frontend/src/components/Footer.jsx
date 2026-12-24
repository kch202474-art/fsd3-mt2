// Update these values with your actual name and roll number before submission
const STUDENT_NAME = import.meta.env.VITE_STUDENT_NAME || "Your Name";
const STUDENT_ROLL_NUMBER =
  import.meta.env.VITE_STUDENT_ROLL_NUMBER || "Your Roll Number";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-title">
          Campus Event Registration System &copy; {new Date().getFullYear()}
        </p>
        <p className="footer-student">
          <strong>Student:</strong> {STUDENT_NAME} &nbsp;|&nbsp;{" "}
          <strong>Roll No:</strong> {STUDENT_ROLL_NUMBER}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
