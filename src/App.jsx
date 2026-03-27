import perros from "./assets/patas.png";

function App() {
  return (
    <div style={{ fontFamily: "Arial", margin: 0, padding: 0 }}>

      {/* HERO */}
      <header style={{
        minHeight: "100vh",
        backgroundImage: `url(${perros})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        padding: "20px",
        backgroundColor: "rgba(255,0,0,0.5)"
      //  backgroundColor: "rgba(0,0,0,0.2)",
      //  backgroundBlendMode: "darken"
        //backgroundSize: "cover",
        //backgroundPosition: "center",
      }}>
     

        <button style={{
          padding: "12px 20px",
          marginTop: "20px",
          background: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold"
        }}>
          Ver productos
        </button>
      </header>

      {/* FILOSOFÍA */}
      <section style={{
        width: "100%",
        padding: "80px 20px",
        textAlign: "center",
        background: "#f4f7f4"
      }}>
        <h2>Nuestra filosofía</h2>

        <p style={{
          maxWidth: "600px",
          margin: "20px auto",
          lineHeight: "1.6"
        }}>
          Creemos que las mascotas necesitan mucho más que cuidados básicos.
          Necesitan juego, estimulación, amor y bienestar real.
        </p>
      </section>

      {/* PRODUCTOS */}
      <section style={{
        width: "100%",
        padding: "80px 20px",
        background: "#ffffff"
      }}>
        <h2 style={{ textAlign: "center", color: "#2e7d32" }}>
          Productos
        </h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap"
        }}>

          {[
            { titulo: "Correas", desc: "Para paseos seguros y cómodos." },
            { titulo: "Juguetes", desc: "Diversión y estimulación diaria." },
            { titulo: "Camas", desc: "Descanso y confort para tu mascota." }
          ].map((prod, i) => (
            <div key={i} style={{
              padding: "20px",
              width: "220px",
              textAlign: "center",
              borderRadius: "15px",
              background: "white",
              boxShadow: "0 6px 15px rgba(0,0,0,0.15)"
            }}>
              <h3>{prod.titulo}</h3>
              <p>{prod.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* ASESORAMIENTO */}
      <section style={{
        width: "100%",
        padding: "80px 20px",
        textAlign: "center",
        background: "#e8f5e9"
      }}>
        <h2>¿Necesitás ayuda con tu mascota?</h2>

        <p style={{ marginTop: "10px" }}>
          Te asesoramos para mejorar su bienestar
        </p>

        <button style={{
          padding: "14px 25px",
          marginTop: "20px",
          background: "white",
          color: "#2e7d32",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold"
        }}>
          Consulta veterinaria online
        </button>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: "#1b5e20",
        color: "white",
        textAlign: "center",
        padding: "20px"
      }}>
        <p>© 2026 Cuatro Patas y Algo Más</p>
      </footer>

    </div>
  );
}

export default App;