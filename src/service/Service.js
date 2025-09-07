const slider = document.getElementById("slider");
    let current = 0;
    const total = slider.children.length;

    function showSlide(index) {
      if (index >= total) current = 0;
      else if (index < 0) current = total - 1;
      else current = index;
      slider.style.transform = `translateX(-${current * 100}%)`;
    }

    function nextSlide() {
      showSlide(current + 1);
    }

    function prevSlide() {
      showSlide(current - 1);
    }

    // Auto slide every 5s
    setInterval(nextSlide, 5000);

    const Topcategories = [
  {
    id: 1,
    title1: "Gaming",
    title2: "Controllers",
    products: 17,
    image: "./src/image/Mask_group_2.webp",
    link: "/controllers",
  },
  {
    id: 2,
    title1: "Gaming",
    title2: "Mouse",
    products: 16,
    image: "./src/image/Mask_group_4.webp",
    link: "/mouse",
  },
  {
    id: 3,
    title1: "Gaming",
    title2: "Chairs",
    products: 4,
    image:"./src/image/Mask_group_6.webp",
    link: "/chairs",
  },
  {
    id: 4,
    title1: "Gaming",
    title2: "Headsets",
    products: 29,
    image:"./src/image/Mask_group_3.webp",
    link: "/headsets",
  },
  {
    id: 5,
    title1: "Keyboards",
    products: 9,
    image: "./src/image/Mask_group_5.webp",
    link: "/keyboards",
  },
  {
    id: 6,
    title1: "Accessories",
    products: 27,
    image: "./src/image/Mask_group_7.webp",
    link: "/accessories",
  },
];

const cpuss =[
    { id: "cpu1", title: "Intel Core i7 12700K", priceOld: "$420", priceDiscount: 380 , image: "./src/image/cpu-1.jpg" },
      { id: "cpu2", title: "AMD Ryzen 7 5800X", priceOld: "$390", priceDiscount: 350, image: "./src/image/cpu-2.jpg" },
      { id: "cpu3", title: "Intel Core i9 13900K", priceOld: "$650", priceDiscount: 599, image: "./src/image/cpu-3.jpg" },
      { id: "cpu4", title: "AMD Ryzen 9 5900X", priceOld: "$550", priceDiscount: 499, image: "./src/image/cpu-4.jpg" },
      { id: "cpu5", title: "Intel Core i5 12400F", priceOld: "$220", priceDiscount: 199, image: "./src/image/cpu-5.jpg" },
      { id: "cpu6", title: "AMD Ryzen 5 5600G", priceOld: "$250", priceDiscount: 210, image: "./src/image/cpu-6.jpg" },
      { id: "cpu7", title: "Intel Core i3 12100", priceOld: "$150", priceDiscount: 120, image: "./src/image/cpu-7.jpg" },
      { id: "cpu8", title: "AMD Ryzen 3 3300X", priceOld: "$180", priceDiscount: 150, image: "./src/image/cpu-8.jpg" }
];
const Grap =
[
  { id: "gpu1", title: "NVIDIA GeForce RTX 4070", priceOld: "$650", priceDiscount: 599, image: "./src/image/grap-1.jpg" },
      { id: "gpu2", title: "AMD Radeon RX 6800 XT", priceOld: "$620", priceDiscount: 570, image: "./src/image/grap-2.jpg"},
      { id: "gpu3", title: "NVIDIA GeForce RTX 4090", priceOld: "$1600", priceDiscount: 499, image: "./src/image/grap-3.jpg" },
      { id: "gpu4", title: "AMD Radeon RX 7900 XT", priceOld: "$950", priceDiscount: 899, image: "./src/image/grap-4.jpg" },
      { id: "gpu5", title: "NVIDIA GeForce RTX 3060 Ti", priceOld: "$450", priceDiscount: 399, image: "./src/image/grap-5.jpg" },
      { id: "gpu6", title: "AMD Radeon RX 6700 XT", priceOld: "$480", priceDiscount: 430, image: "./src/image/grap-6.jpg"},
      { id: "gpu7", title: "NVIDIA GeForce GTX 1660", priceOld: "$300", priceDiscount: 260, image: "./src/image/grap-7.jpg" },
      { id: "gpu8", title: "AMD Radeon RX 6600", priceOld: "$330", priceDiscount: 290, image: "./src/image/grap-8.jpg" }
];
const Memory=
[
  { id: "ram1", title: "Corsair Vengeance 16GBDDR5", priceOld: "$150", priceDiscount: 120, image: "./src/image/memory-1.jpg"},
      { id: "ram2", title: "G.Skill Trident Z 32GB DDR4", priceOld: "$180", priceDiscount: 140, image: "./src/image/memory-2.jpg" },
      { id: "ram3", title: "Kingston Fury 16GB DDR4", priceOld: "$95", priceDiscount:75, image: "./src/image/memory-3.jpg" },
      { id: "ram4", title: "Crucial Ballistix 8GB DDR4", priceOld: "$60", priceDiscount:45, image: "./src/image/memory-4.jpg" },
      { id: "ram5", title: "TeamGroup T-Force 32GB", priceOld: "$210", priceDiscount: 180, image: "./src/image/memory-5.jpg"},
      { id: "ram6", title: "Patriot Viper 16GB DDR4", priceOld: "$85", priceDiscount:65, image: "./src/image/memory-6.jpg" },
      { id: "ram7", title: "ADATA XPG Lancer 32GB", priceOld: "$200", priceDiscount: 170, image: "./src/image/memory-7.jpg" },
      { id: "ram8", title: "Samsung 8GB DDR4 OEM", priceOld: "$40", priceDiscount:30, image: "./src/image/memory-8.jpg" }
];
const Monitor =[
  { id: "monitor1", title: "ASUS TUF Gaming 27", priceOld: "$320", priceDiscount: 280, image: "./src/image/monitor-1.jpg" },
      { id: "monitor2", title: "LG UltraGear 34'' Curved", priceOld: "$650", priceDiscount: 580, image: "./src/image/monitor-2.jpg" },
      { id: "monitor3", title: "Dell Alienware 32'' QD-OLED", priceOld: "$1200", priceDiscount: 1100, image: "./src/image/monitor-3.jpg" },
      { id: "monitor4", title: "Samsung Odyssey G7 27''", priceOld: "$700", priceDiscount: 630, image: "./src/image/monitor-4.jpg" },
      { id: "monitor5", title: "Acer Predator 24'' 144Hz", priceOld: "$250", priceDiscount: 220, image: "./src/image/monitor-5.jpg" },
      { id: "monitor6", title: "MSI Optix 27'' Curved", priceOld: "$320", priceDiscount: 280, image: "./src/image/monitor-6.jpg" },
      { id: "monitor7", title: "BenQ Zowie XL2411K 24''", priceOld: "$220", priceDiscount: 190, image: "./src/image/monitor-7.jpg" },
      { id: "monitor8", title: "Gigabyte M32U 32'' 4K", priceOld: "$800", priceDiscount: 750, image: "./src/image/monitor-8.jpg" }
];




const productCard = document.getElementById('productcard');

//Grap
function grap(){
  const copu= document.getElementById('btnc')
  const copum= document.getElementById('btnm')
  const copumo = document.getElementById('btnmo')
  const copug =document.getElementById('btng')
  
  copug.style.backgroundColor="#CAD5E3"
  copug.style.color="red"
  
  
  copum.style.backgroundColor="#F42C37"
  copum.style.color="white"
  copu.style.backgroundColor="#F42C37"
  copu.style.color="white"
  copumo.style.backgroundColor="#F42C37"
  copumo.style.color="white"

  productCard.innerHTML="";
  Grap.forEach((cpus)=>{
    productCard.innerHTML +=
    `
      <div class="lg:w-[20%] w-full h-auto group border-slate-500 bg-white border flex flex-wrap justify-center flex-col rounded-lg">
        <div class="w-[100%] h-[300px]  py-5 px-5">
          <img class="w-full h-full" src="${cpus.image}" alt="">
        </div>
        <div class="relative px-5 py-5">
          <h1 class="text-xl font-bold ">${cpus.title}</h1>
          <div class="flex items-center">
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
          </div>
          <!-- price -->
          <div>
            <!-- priceold -->
            <h1 class="text-xl font-bold text-slate-500"><del>${cpus.priceOld}</del></h1>
            <!-- priceDiscount -->
            <h1 class="text-xl font-bold">$${cpus.priceDiscount}</h1>
          </div>
          <button class="absolute bottom-2 right-2 text-xl bg-red-500 text-white group-hover:bg-slate-300 transition-all duration-300 ease-in-out group-hover:text-red-500 px-5 rounded-lg py-3 font-bold ">App card</button>
        </div> 
      </div>
    `;
  })
}

// monitor
function monitor(){
  const copu= document.getElementById('btnc')
  const copum= document.getElementById('btnm')
  const copumo = document.getElementById('btnmo')
  const copug =document.getElementById('btng')
  
  copumo.style.backgroundColor="#CAD5E3"
  copumo.style.color="red"
  
  
  copum.style.backgroundColor="#F42C37"
  copum.style.color="white"
  copu.style.backgroundColor="#F42C37"
  copu.style.color="white"
  copug.style.backgroundColor="#F42C37"
  copug.style.color="white"

  productCard.innerHTML="";
  Monitor.forEach((cpus)=>{
    productCard.innerHTML +=
    `
      <div class="lg:w-[20%] w-full h-auto group border-slate-500 bg-white border flex flex-wrap justify-center flex-col rounded-lg">
        <div class="w-[100%] h-[300px]  py-5 px-5">
          <img class="w-full h-full" src="${cpus.image}" alt="">
        </div>
        <div class="relative px-5 py-5">
          <h1 class="text-xl font-bold ">${cpus.title}</h1>
          <div class="flex items-center">
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
          </div>
          <!-- price -->
          <div>
            <!-- priceold -->
            <h1 class="text-xl font-bold text-slate-500"><del>${cpus.priceOld}</del></h1>
            <!-- priceDiscount -->
            <h1 class="text-xl font-bold">$${cpus.priceDiscount}</h1>
          </div>
          <button class="absolute bottom-2 right-2 text-xl bg-red-500 text-white group-hover:bg-slate-300 transition-all duration-300 ease-in-out group-hover:text-red-500 px-5 rounded-lg py-3 font-bold ">App card</button>
        </div> 
      </div>
    `;
  })
}

// memory
function memory(){
  const copu= document.getElementById('btnc')
  const copum= document.getElementById('btnm')
  const copumo = document.getElementById('btnmo')
  const copug =document.getElementById('btng')

  
  copum.style.backgroundColor="#CAD5E3"
  copum.style.color="red"
  
  copu.style.backgroundColor="#F42C37"
  copu.style.color="white"
  copumo.style.backgroundColor="#F42C37"
  copumo.style.color="white"
  copug.style.backgroundColor="#F42C37"
  copug.style.color="white"

  productCard.innerHTML="";
  Memory.forEach((cpus)=>{
    productCard.innerHTML +=
    `
      <div class="lg:w-[20%] w-full h-auto group border-slate-500 bg-white border flex flex-wrap justify-center flex-col rounded-lg">
        <div class="w-[100%] h-[300px]  py-5 px-5">
          <img class="w-full h-full" src="${cpus.image}" alt="">
        </div>
        <div class="relative px-5 py-5">
          <h1 class="text-xl font-bold ">${cpus.title}</h1>
          <div class="flex items-center">
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
          </div>
          <!-- price -->
          <div>
            <!-- priceold -->
            <h1 class="text-xl font-bold text-slate-500"><del>${cpus.priceOld}</del></h1>
            <!-- priceDiscount -->
            <h1 class="text-xl font-bold">$${cpus.priceDiscount}</h1>
          </div>
          <button class="absolute bottom-2 right-2 text-xl bg-red-500 text-white group-hover:bg-slate-300 transition-all duration-300 ease-in-out group-hover:text-red-500 px-5 rounded-lg py-3 font-bold ">App card</button>
        </div> 
      </div>
    `;
  })
}

// cpu
function cpu(){
  const copu= document.getElementById('btnc')
  const copum= document.getElementById('btnm')
  const copumo = document.getElementById('btnmo')
  const copug =document.getElementById('btng')

  
  copu.style.backgroundColor="#CAD5E3"
  copu.style.color="red"
  
  copum.style.backgroundColor="#F42C37"
  copum.style.color="white"
  copumo.style.backgroundColor="#F42C37"
  copumo.style.color="white"
  copug.style.backgroundColor="#F42C37"
  copug.style.color="white"

  productCard.innerHTML="";
  cpuss.forEach((cpus)=>{
    productCard.innerHTML +=
    `
      <div class="lg:w-[20%] w-full h-auto group border-slate-500 bg-white border flex flex-wrap justify-center flex-col rounded-lg">
        <div class="w-[100%] h-[300px]  py-5 px-5">
          <img class="w-full h-full" src="${cpus.image}" alt="">
        </div>
        <div class="relative px-5 py-5">
          <h1 class="text-xl font-bold ">${cpus.title}</h1>
          <div class="flex items-center">
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
          </div>
          <!-- price -->
          <div>
            <!-- priceold -->
            <h1 class="text-xl font-bold text-slate-500"><del>${cpus.priceOld}</del></h1>
            <!-- priceDiscount -->
            <h1 class="text-xl font-bold">$${cpus.priceDiscount}</h1>
          </div>
          <button class="absolute bottom-2 right-2 text-xl bg-red-500 text-white group-hover:bg-slate-300 transition-all duration-300 ease-in-out group-hover:text-red-500 px-5 rounded-lg py-3 font-bold ">App card</button>
        </div> 
      </div>
    `;
  })
}
const copu= document.getElementById('btnc')
  const copum= document.getElementById('btnm')

  
  copu.style.backgroundColor="#CAD5E3"
  copu.style.color="red"
  
  copum.style.backgroundColor="#F42C37"
  copum.style.color="white"
  productCard.innerHTML="";
  cpuss.forEach((cpus)=>{
    productCard.innerHTML +=
    `
      <div class="lg:w-[20%] w-full h-auto group border-slate-500 bg-white border flex flex-wrap justify-center flex-col rounded-lg">
        <div class="w-[100%] h-[300px]  py-5 px-5">
          <img class="w-full h-full" src="${cpus.image}" alt="">
        </div>
        <div class="relative px-5 py-5">
          <h1 class="text-xl font-bold ">${cpus.title}</h1>
          <div class="flex items-center">
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
            <i class="bi bi-star-fill text-red-600"></i>
          </div>
          <!-- price -->
          <div>
            <!-- priceold -->
            <h1 class="text-xl font-bold text-slate-500"><del>${cpus.priceOld}</del></h1>
            <!-- priceDiscount -->
            <h1 class="text-xl font-bold">$${cpus.priceDiscount}</h1>
          </div>
          <button class="absolute bottom-2 right-2 text-xl bg-red-500 text-white group-hover:bg-slate-300 transition-all duration-300 ease-in-out group-hover:text-red-500 px-5 rounded-lg py-3 font-bold ">App card</button>
        </div> 
      </div> 
    `;
  })






const card = document.getElementById('card')


Topcategories.forEach((product)=>{
    card.innerHTML +=
    `
    <div class="w-full lg:w-[30%] h-[320px] rounded-lg bg-gray-100 relative group">
                <img class="w-full h-full" src="${product.image}" alt="">
                <div class="absolute top-10 left-10">
                    <button class="bg-white font-bold px-6 transition-all duration-400 ease-in-out rounded-md  group-hover:bg-red-500 group-hover:text-white py-2 text-gray-400">${product.products} Product</button>
                    <h1 class="lg:text-4xl md:text-3xl text-2xl font-bold">${product.title1}</h1>
                    <h1 class="lg:text-4xl md:text-3xl text-2xl font-bold">${product.title2}</h1>
                </div>
            </div>
    `
});

// const openSearch = document.getElementById('open_search');

 const searchBox = document.getElementById("open_search");
  const cardBox = document.getElementById("open_card");
  const listBox = document.getElementById("open_list");

    function toggleSearch() {
        // Open search
        searchBox.classList.remove("-translate-x-full");
        searchBox.classList.add("translate-x-0");

        // Close card
        cardBox.classList.remove("translate-x-0");
        cardBox.classList.add("translate-x-full");
    }

    function Opencard() {
        // Open card
        cardBox.classList.remove("translate-x-full");
        cardBox.classList.add("translate-x-0");

        // Close search
        searchBox.classList.remove("translate-x-0");
        searchBox.classList.add("-translate-x-full");
    }
    function Openlist(){
        listBox.classList.remove("-translate-x-full");
        listBox.classList.add("translate-x-0");
    }

    function cleanlist() { 
        listBox.classList.remove("translate-x-0");
        listBox.classList.add("-translate-x-full");
    }
    function cleanSearch() {
        searchBox.classList.add("-translate-x-full");
        searchBox.classList.remove("translate-x-0");
    } 

    function clean() {
        cardBox.classList.remove("translate-x-0");
        cardBox.classList.add("translate-x-full");
    }

    