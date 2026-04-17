export default function GoogleMapSection() {
  return (
    <div style={{ width: "100%", marginTop: "40px" }}>
      <iframe
        src="https://www.google.com/maps?q=Jubilee%20Hills%20Hyderabad&output=embed"
        width="100%"
        height="450"
        style={{
          border: 0,
          display: "block",
        }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}