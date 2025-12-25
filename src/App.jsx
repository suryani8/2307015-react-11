import { useState } from "react"
import reactLogo from "./assets/react.svg"
import viteLogo from "/vite.svg"
import "./App.css"
import NoCleanUp from "./NoCleanUp"
import WithCleanUp from "./WithCleanUp"
import Users from "./Users"
import FormMahasiswa from "./FormMahasiswa"
import ListMahasiswa from "./ListMahasiswa"

function App() {
  // State
  const [mahasiswa, setMahasiswa] = useState([])
  const [editData, setEditData] = useState(null)
  const [showNoCleanUp, setShowNoCleanUp] = useState(false)
  const [showWithCleanUp, setShowWithCleanUp] = useState(false)

  const addMahasiswa = (data) => {
    setMahasiswa([...mahasiswa, data])
  }

  const deleteMahasiswa = (id) => {
    setMahasiswa(mahasiswa.filter((m) => m.id !== id))
  }

  const updateMahasiswa = (data) => {
    setMahasiswa(mahasiswa.map((m) => (m.id === data.id ? data : m)))
    setEditData(null)
  }

  const cardStyle = {
    border: "1px solid grey",
    borderRadius: "20px",
    padding: "20px",
    margin: "30px auto",
    maxWidth: "500px",
  }

  return (
    <div className="container-center">
      {/* Logo Animasi */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo vite" alt="Vite Logo" />
        </a>
        <a href="https://reactjs.org" target="_blank">
          <img src={reactLogo} className="logo react" alt="React Logo" />
        </a>
      </div>

      <h2>useEffect Clean Up</h2>

      <button onClick={() => setShowNoCleanUp(!showNoCleanUp)}>
        Tombol No Clean Up
      </button>
      <button
        onClick={() => setShowWithCleanUp(!showWithCleanUp)}
        style={{ marginLeft: 10 }}
      >
        Tombol With Clean Up
      </button>

      <hr />

      {showNoCleanUp && <NoCleanUp />}
      {showWithCleanUp && <WithCleanUp />}

      {/* DAFTAR PENGGUNA */}
      <h2>DAFTAR PENGGUNA</h2>
      <Users />

      {/* MANAJEMEN MAHASISWA */}
      <h2>MANAJEMEN MAHASISWA</h2>

      {/* Kotak Form Mahasiswa */}
      <div
        style={{ ...cardStyle, marginBottom: "20px", backgroundColor: "white" }}
      >
        <FormMahasiswa
          addMahasiswa={addMahasiswa}
          updateMahasiswa={updateMahasiswa}
          editData={editData}
        />
      </div>

      {/* Kotak Daftar Mahasiswa */}
      <div style={{ ...cardStyle, backgroundColor: "white" }}>
        <ListMahasiswa
          mahasiswa={mahasiswa}
          onDelete={deleteMahasiswa}
          onEdit={setEditData}
        />
      </div>
    </div>
  )
}

export default App
