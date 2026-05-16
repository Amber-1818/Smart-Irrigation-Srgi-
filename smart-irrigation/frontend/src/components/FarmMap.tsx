function FarmMap() {

  return (

    <div style={{
      marginTop: "30px",
      background: "white",
      padding: "20px",
      borderRadius: "20px",
      boxShadow: "0px 5px 20px rgba(0,0,0,0.2)"
    }}>

      <h2 style={{
        marginBottom: "20px"
      }}>
        🛰 Farm Location Map
      </h2>

      <iframe
        title="Farm Map"
        width="100%"
        height="450"
        style={{
          border: "0",
          borderRadius: "20px"
        }}
        loading="lazy"
        allowFullScreen
        src="https://maps.google.com/maps?q=23.2599,77.4126&z=15&output=embed"
      ></iframe>

    </div>
  )
}

export default FarmMap