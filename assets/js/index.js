let d=document.getElementById("apod-date")
const today = new Date().toISOString().split("T")[0];
let h3 =document.getElementById('apod-title')
let i=document.getElementById('apod-date-detail')
let temp=document.getElementById('apod-date-info')
let p=document.getElementById('apod-explanation')
// WRITE YOUR JS CODE HERE
async function loadPhoto() {
  try {
    const res = await fetch("https://api.nasa.gov/planetary/apod?api_key=BQPG36vmmK8xH7TYegxs2muiS2Pckkn1IpXLIorA");
    const data = await res.json();
    let picture=document.getElementById("apod-image")
    picture.setAttribute("src",data.url)
    d.innerHTML=`Astronomy Picture of the Day - ${today}`
    i.innerHTML=today
    temp.innerHTML=today
    p.innerHTML=data.explanation
    h3.innerHTML=data.title
  } catch (err) {
    console.error(err);
  }
}
async function loadPhotoByDate(dateValue) {
  try {
    const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=BQPG36vmmK8xH7TYegxs2muiS2Pckkn1IpXLIorA&date=${dateValue}`);
    const data = await res.json();
    let picture=document.getElementById("apod-image")
     d.innerHTML=`Astronomy Picture of the Day - ${dateValue}`
      h3.innerHTML=data.title
        p.innerHTML=data.explanation
       i.innerHTML=dateValue
        temp.innerHTML=dateValue
    picture.setAttribute("src",data.url)
  } catch (err) {
    console.error(err);
  }
}
loadPhoto()
document.getElementById("load-date-btn").addEventListener("click", () => {
  const dateValue = document.getElementById("apod-date-input").value;
  loadPhotoByDate(dateValue)

})
document.getElementById("today-apod-btn").addEventListener("click", () => {
loadPhoto();

})

async function loadPlanets() {
  const res = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
 let planets = await res.json();   
planets=planets.bodies;
  const container = document.getElementById("planets-grid");
  container.innerHTML = "";        

 for(let z=0;z<planets.length;z++){
    container.innerHTML += `
       <div
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="${planets[z].name}"
              style="--planet-color: #eab308"
              onmouseover="this.style.borderColor='#eab30880'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${planets[z].image}"
                  alt="${planets[z].name}"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${planets[z].name}</h4>
              <p class="text-xs text-slate-400 text-center">${planets[z].gravity} AU</p>
            </div>
    `;
}
 
}

loadPlanets();

function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

document.getElementById("todayLink")
  .addEventListener("click", () => showSection("today-in-space"));

document.getElementById("launchesLink")
  .addEventListener("click", () => showSection("launches"));
  
document.getElementById("planetsLink")
  .addEventListener("click", () => showSection("planets"));