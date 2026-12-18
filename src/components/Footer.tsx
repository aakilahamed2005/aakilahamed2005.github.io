const styles = {
    backgroundColor: "#111827",
    color: "#ffffff",
    padding: "24px",
    textAlign: "center" as const,
    fontWeight: "700",
    fontSize: "16px",
    letterSpacing: "0.5px",
    borderTop: "2px solid #374151"
};

const Footer = () => {
    return (
        <footer style={styles}>
            © 2026 aakilahamed.me
        </footer>
    );
};

export default Footer;