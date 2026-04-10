import logoImage from "../../../../assets/FV-Logo-Transparent-Grayscale.png";

const LogoComponent = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#24274c",
        height: "145px", // Adjust this value according to your layout
      }}
    >
      <img
        src={logoImage}
        alt="Logo"
        style={{
          cursor: "pointer",
          maxWidth: "33.5vh",
          maxHeight: "33.5vh",
        }}
      />
    </div>
  );
};

export default LogoComponent;
