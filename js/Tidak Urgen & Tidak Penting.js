const data = JSON.parse(localStorage.getItem("data")) || [];
// const list1 = document.getElementById("div-urgen&penting");

const date = new Date();

        document.getElementById('date').innerText =
        date.toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

// const divHarus = document.getElementById("div-berlangsung");

// divHarus.innerHTML = data
//   .filter(d => d.prioritas === "URGEN & PENTING")
//   .map(d => `
//     <div class="bg-amber-50 hover:bg-[#9a9b9c]
//                 px-5 pt-2 rounded-lg shadow-md mt-4
//                 transition">

//       <div class="list-tugas flex items-center gap-2 mb-2 pt-3 ">
//         <img src="/Icon/List Icon.png" class="w-[27px] h-[27px]">

//         <h4 class="font-medium">
//           ${d.teks}
//         </h4>
//         <input type="checkbox"
//           onchange="toggleSelesai(${d.id})" class="ml-auto w-5 h-5 cursor-pointer">
//       </div>

//       <p class="text-gray-700 break-words">
//         ${d.deskripsi}
//       </p>

//       <p class="text-sm text-gray-500 pb-4">
//         ${d.tanggal}
//       </p>

//     </div>
//   `)
//   .join("");


  function toggleSelesai(d) {
  data[d].selesai = !data[d].selesai;
  render();
}

function render() {
  const aktifDiv = document.getElementById("div-berlangsung");
  const selesaiDiv = document.getElementById("div-selesai");

//   aktifDiv.innerHTML = data
//     .filter(d => d.prioritas === "TIDAK URGEN & TIDAK PENTING")
//     .map((d,i) => !d.selesai ? `
//           <div class="bg-amber-50 hover:bg-[#9a9b9c]
//                 px-5 pt-2 rounded-lg shadow-md mt-4
//                 transition">

//       <div class="list-tugas flex items-center gap-2 mb-2 pt-3 ">
//         <img src="/Icon/List Icon.png" class="w-[27px] h-[27px]">

//         <h4 class="font-medium">
//           ${d.teks}
//         </h4>
//         <input type="checkbox"
//           onchange="toggleSelesai(${i})" class="ml-auto w-5 h-5 cursor-pointer">
//       </div>

//       <p class="text-gray-700 break-words">
//         ${d.deskripsi}
//       </p>

//       <p class="text-sm text-gray-500 pb-4">
//         ${d.tanggal}
//       </p>

//     </div>
//   ` : "")
//     .join("");

aktifDiv.innerHTML = data
  .filter(d => d.prioritas === "TIDAK URGEN & TIDAK PENTING")
  .map(d => {
    const i = data.indexOf(d); // ✅ index asli

    return !d.selesai ? `
      <div class="bg-amber-50 hover:bg-[#d3d7e0]
            px-5 pt-2 rounded-lg shadow-md mt-4
            transition">

        <div class="list-tugas flex items-center gap-2 mb-2 pt-3 ">
          <img src="/Icon/List Icon.png" class="w-[27px] h-[27px]">

          <h4 class="font-medium">
            ${d.teks}
          </h4>

          <input type="checkbox"
            onchange="toggleSelesai(${i})"
            class="ml-auto w-5 h-5 cursor-pointer">
        </div>

        <p class="text-gray-700 break-words">
          ${d.deskripsi}
        </p>

        <p class="text-sm text-gray-500 pb-4">
          ${d.tanggal}
        </p>

      </div>
    ` : "";
  })
  .join("");


//   selesaiDiv.innerHTML = data
//     .filter(d => d.prioritas === "TIDAK URGEN & TIDAK PENTING")
//     .map((d,i) => d.selesai ? `
//           <div class="bg-amber-50 hover:bg-[#9a9b9c]
//                 px-5 pt-2 rounded-lg shadow-md mt-4
//                 transition">

//       <div class="list-tugas flex items-center gap-2 mb-2 pt-3 ">
//         <img src="/Icon/List Icon.png" class="w-[27px] h-[27px]">

//         <h4 class="font-medium line-through text-gray-500">
//           ${d.teks}
//         </h4>
//         <input type="checkbox" checked
//           onchange="toggleSelesai(${i})" class="ml-auto w-5 h-5 cursor-pointer">
//       </div>

//       <p class="line-through text-gray-500 break-words">
//         ${d.deskripsi}
//       </p>

//       <p class="line-through text-gray-500 text-sm text-gray-500 pb-4">
//         ${d.tanggal}
//       </p>

//     </div>
//   ` : "")
//     .join("");

selesaiDiv.innerHTML = data
  .filter(d => d.prioritas === "TIDAK URGEN & TIDAK PENTING")
  .map(d => {
    const i = data.indexOf(d); // ✅ index asli

    return d.selesai ? `
      <div class="bg-amber-50 hover:bg-[#d3d7e0]
            px-5 pt-2 rounded-lg shadow-md mt-4
            transition">

        <div class="list-tugas flex items-center gap-2 mb-2 pt-3 ">
          <img src="/Icon/List Icon.png" class="w-[27px] h-[27px]">

          <h4 class="font-medium line-through text-gray-500">
            ${d.teks}
          </h4>

          <input type="checkbox" checked
            onchange="toggleSelesai(${i})"
            class="ml-auto w-5 h-5 cursor-pointer">
        </div>

        <p class="line-through text-gray-500 break-words">
          ${d.deskripsi}
        </p>

        <p class="line-through text-gray-500 text-sm text-gray-500 pb-4">
          ${d.tanggal}
        </p>

      </div>
    ` : "";
  })
  .join("");

}

function filter(kategori) {
  let cards = document.getElementsByClassName("card");

  for (let i = 0; i < cards.length; i++) {

    // sembunyikan semua dulu
    cards[i].classList.remove("show");

    // tampilkan jika cocok
    if (cards[i].classList.contains(kategori)) {
      cards[i].classList.add("show");
    }

  }
}

render();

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