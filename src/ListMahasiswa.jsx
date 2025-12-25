function ListMahasiswa({ mahasiswa, onDelete, onEdit }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Daftar Mahasiswa</h3>

      <div className="grid-container">
        {mahasiswa.length === 0 ? (
          <p style={{ gridColumn: "span 3", textAlign: "center" }}>
            Belum ada data
          </p>
        ) : (
          mahasiswa.map((mahasiswa) => (
            <div
              key={mahasiswa.id}
              style={{
                padding: "15px",
                borderRadius: "10px",
                backgroundColor: "#f0f8ff",
                border: "1px solid #b0c4de",
                marginBottom: "10px",
              }}
            >
              <p>Nama: {mahasiswa.nama}</p>
              <p>Jurusan: {mahasiswa.jurusan}</p>
              <div style={{ marginTop: "15px", textAlign: "center" }}>
                <button
                  onClick={() => onEdit(mahasiswa)}>
                  Edit
                </button>
                <button
                  onClick={() => onDelete(mahasiswa.id)}>
                  Hapus
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ListMahasiswa
