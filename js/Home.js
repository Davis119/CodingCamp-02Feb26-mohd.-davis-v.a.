// Ambil data dari LocalStorage
        const data = JSON.parse(localStorage.getItem("data")) || [];
        const list1 = document.getElementById("div-urgen&penting");
        const list2 = document.getElementById("div-tidak-urgen&penting");
        const list3 = document.getElementById("div-urgen&tidak-penting");
        const list4 = document.getElementById("div-tidak-urgen&tidak-penting");
        const date = new Date();

        document.getElementById('jml-tugas').innerText = data.length;
        
        document.getElementById('date').innerText =
        date.toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        list1.innerHTML = data
        .filter(d => d.prioritas === "URGEN & PENTING")
        .map(d => `

            <div class="list-tugas">
                <img src="/Icon/List Icon.png" 
                    class="w-[27px] h-[27px]">

                <h4 class="font-medium text-gray-800 break-words">
                ${d.teks}
                </h4>
            </div>
        `)
        .join("");

        list2.innerHTML = data
        .filter(d => d.prioritas === "TIDAK URGEN & PENTING")
        .map(d => `
            

            <div class="list-tugas">
                <img src="/Icon/List Icon.png" 
                    class="w-[27px] h-[29px]">

                <h4 class="font-medium text-gray-800 break-words">
                ${d.teks}
                </h4>
            </div>
        `)
        .join("");

         list3.innerHTML = data
        .filter(d => d.prioritas === "URGEN & TIDAK PENTING")
        .map(d => `
            

            <div class="list-tugas">
                <img src="/Icon/List Icon.png" 
                    class="w-[27px] h-[29px]">

                <h4 class="font-medium text-gray-800 break-words">
                ${d.teks}
                </h4>
            </div>
        `)
        .join("");

        list4.innerHTML = data
        .filter(d => d.prioritas === "TIDAK URGEN & TIDAK PENTING")
        .map(d => `
            

            <div class="list-tugas">
                <img src="/Icon/List Icon.png" 
                    class="w-[27px] h-[29px]">

                <h4 class="font-medium text-gray-800 break-words">
                ${d.teks}
                </h4>
            </div>
        `)
        .join("");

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