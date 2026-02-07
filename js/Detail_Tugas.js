let data = JSON.parse(localStorage.getItem("data")) || [];

// ===== SUBMIT FORM =====
document.getElementById("formTugas")
  .addEventListener("submit", function(e) {

  e.preventDefault(); // mencegah reload

  const input = document.getElementById("inputTugas").value;
  const pilih = document.querySelector('input[name="lvl_prioritas"]:checked');
  const date_tugas = document.getElementById("setDate_Tugas").value;
  const deskripsi = document.getElementById("detail-kegiatan").value;

  if (!input.trim() || !date_tugas || !deskripsi.trim() || !pilih) {
    alert("Semua field harus diisi!");
    return;
  }

  const tugas = {
    id: Date.now(),
    teks: input,
    prioritas: pilih.value,
    tanggal: date_tugas,
    deskripsi: deskripsi,
    selesai: false
  };

  data.push(tugas);

  simpan();
  tampilkan();

  // reset form
  this.reset();
});

// ===== DELETE =====
function hapus(id) {
  data.splice(data.findIndex(d => d.id === id), 1);

  simpan();
  tampilkan();
}

// ===== READ =====
function tampilkan() {
  const output = document.getElementById("output-kegiatan");

  output.innerHTML = data
  .map(t => `
    <div class="bg-[#EDEDED] w-[46%] mx-auto rounded-xl shadow-md p-4 mb-4
                hover:shadow-lg hover:-translate-y-1
                transition-all duration-200 overflow-hidden break-words">

      <div class="flex justify-between items-start">

        <div>
          <h3 class="text-xl font-semibold">${t.teks}</h3>
          <p class="text-base text-gray-500 mt-1">
            ${t.tanggal}
          </p>
        </div>

        <button onclick="hapus(${t.id})"
          class="bg-red-500 hover:bg-red-600
                 text-white px-3 py-1 rounded-lg text-sm">
          Hapus
        </button>

      </div>

      <span class="
        inline-block mt-2 px-2 py-1 text-lg rounded-lg font-medium
        ${t.prioritas === 'URGEN & PENTING' ? 'bg-red-100 text-red-600' :
          t.prioritas === 'URGEN & TIDAK PENTING' ? 'bg-orange-100 text-orange-700' :
          t.prioritas === 'TIDAK URGEN & PENTING' ? 'bg-blue-100 text-blue-700' :
          t.prioritas === 'TIDAK URGEN & TIDAK PENTING' ? 'bg-green-100 text-green-700' :
          'bg-gray-100 text-gray-600'}
      ">
        ${t.prioritas}
      </span>

      <p class="mt-3 text-gray-700">
        ${t.deskripsi}
      </p>

    </div>
  `)
  .join("");

}

// ===== DELETE TERAKHIR =====
// function hapusTerakhir() {
//   data.pop();
//   simpan();
//   tampilkan();
// }

// ===== SIMPAN =====
function simpan() {
  localStorage.setItem("data", JSON.stringify(data));
}

// load awal
tampilkan();

const menu = document.getElementById("menu");

function toggleMenu(e){
  e.stopPropagation();

  menu.classList.toggle("hidden");

  setTimeout(() => {
    menu.classList.toggle("scale-95");
    menu.classList.toggle("opacity-0");
  }, 10);
}

// Klik luar tutup
document.addEventListener("click", () => {
  menu.classList.add("hidden");
  menu.classList.add("scale-95");
  menu.classList.add("opacity-0");
});