import { useEffect, useState } from "react"

function FormMahasiswa({ addMahasiswa, editData, updateMahasiswa }) {
  const [nama, setNama] = useState("")
  const [jurusan, setJurusan] = useState("")

  useEffect(() => {
    if (editData) {
      setNama(editData.nama)
      setJurusan(editData.jurusan)
    }
  }, [editData])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editData) {
      updateMahasiswa({
        ...editData,
        nama,
        jurusan,
      });
    } else {
      
      addMahasiswa({
        id: Date.now(),
        nama,
        jurusan,
      })
    }

    setNama("")
    setJurusan("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Form Mahasiswa</h3>
      <input
        type="text"
        placeholder="Nama"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        required
      />
      <br />
      <input
        type="text"
        placeholder="Jurusan"
        value={jurusan}
        onChange={(e) => setJurusan(e.target.value)}
        required
      />
      <br />
      <button type="submit">
        {editData ? "Update" : "Tambah"}
      </button>
    </form>
  )
}

export default FormMahasiswa