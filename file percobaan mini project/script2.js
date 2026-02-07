let data = JSON.parse(localStorage.getItem("data")) || [];

// ===== CREATE =====
function tambah() {
  const input = document.getElementById("inputTugas");

  const tugas = {
    id: Date.now(),
    teks: input.value
  };

  data.push(tugas);
  simpan();
  tampilkan();

  input.value = "";
}

// ===== READ =====
function tampilkan() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(t => {
    list.innerHTML += `
      <li>
        ${t.teks}
        <button onclick="edit(${t.id})">Edit</button>
        <button onclick="hapus(${t.id})">Hapus</button>
      </li>
    `;
  });
}

// ===== UPDATE =====
function edit(id) {
  const baru = prompt("Edit tugas:");

  data = data.map(t =>
    t.id === id ? { ...t, teks: baru } : t
  );

  simpan();
  tampilkan();
}

// ===== DELETE =====
function hapus(id) {
  data = data.filter(t => t.id !== id);

  simpan();
  tampilkan();
}

// ===== SIMPAN KE STORAGE =====
function simpan() {
  localStorage.setItem("data", JSON.stringify(data));
}

// load awal
tampilkan();
