// Adatok (példa, statikus)
const tracks = [
  "Monaco Circuit",
  "Silverstone",
  "Spa-Francorchamps",
  "Monza",
  "Circuit of the Americas",
  "Suzuka",
  "Interlagos"
];

const constructors = [
  {name: "McLaren", points: 650},
  {name: "Mercedes", points: 325},
  {name: "Ferrari", points: 298},
  {name: "Red Bull", points: 290}
];

const drivers = [
  {name: "Oscar Piastri", team: "McLaren", points: 336},
  {name: "Lando Norris", team: "McLaren", points: 314},
  {name: "Max Verstappen", team: "Red Bull", points: 273},
  {name: "George Russell", team: "Mercedes", points: 237},
];

// --- Kötelező elemek a feladat szerint: tömb, elágazás, ciklus, logikai, aritmetika, függvények ---

// 1) Tömb feldolgozás (ciklussal) - kilistázás
function populateTracksList() {
  const ul = document.getElementById('tracksList');
  if(!ul) return;
  ul.innerHTML = '';
  for(let i=0;i<tracks.length;i++){
    const li = document.createElement('li');
    li.textContent = `${i+1}. ${tracks[i]}`;
    ul.appendChild(li);
  }
}

// 2) Paraméteres kereső függvény (keresés) - visszaadja első találat indexét vagy -1-et
function findTrackByName(query){
  // logikai művelet: kisbetű összehasonlítás
  const q = query.trim().toLowerCase();
  for(let i=0;i<tracks.length;i++){
    if(tracks[i].toLowerCase().includes(q)) return i;
  }
  return -1;
}

// 3) Számlálás (programozási tétel: számlálás)
function countTracks(){
  let count = 0;
  for(const _ of tracks){
    count += 1; // aritmetikai művelet
  }
  return count;
}

// 4) Összegzés (programozási tétel: összegzés)
function getConstructorsPointsSum(){
  let sum = 0;
  for(const c of constructors){
    sum += c.points; // aritmetika
  }
  return sum;
}

// 5) Keresés pilóta szerint (paraméteres)
function findDriverByName(name){
  const q = name.trim().toLowerCase();
  for(const d of drivers){
    if(d.name.toLowerCase().includes(q)) return d;
  }
  return null;
}

// 6) Maximum kiválasztás (programozási tétel: maximum)
function getTopDriver(){
  if(drivers.length === 0) return null;
  let top = drivers[0];
  for(const d of drivers){
    if(d.points > top.points) top = d;
  }
  return top;
}

// 7) Példa: átlagpont számítása (függvény, aritmetikai)
function calculateAverageDriverPoints(){
  if(drivers.length === 0) return 0;
  let sum = 0;
  for(const d of drivers) sum += d.points;
  return sum / drivers.length;
}

// 8) UI funkciók és eseménykezelés
document.addEventListener('DOMContentLoaded', ()=>{
  populateTracksList();

  // teams page render
  const teamsContainer = document.getElementById('teamsContainer');
  if(teamsContainer){
    for(const c of constructors){
      const div = document.createElement('div');
      div.className = 'team';
      div.innerHTML = `<h3>${c.name}</h3><p>Pontok: ${c.points}</p>`;
      teamsContainer.appendChild(div);
    }
  }

  const constructorsList = document.getElementById('constructorsList');
  if(constructorsList){
    constructorsList.innerHTML = '';
    for(const c of constructors){
      const li = document.createElement('li');
      li.textContent = `${c.name} — ${c.points} pont`;
      constructorsList.appendChild(li);
    }
    const s = document.getElementById('constructorsSum');
    if(s) s.textContent = getConstructorsPointsSum();
  }

  const driversList = document.getElementById('driversList');
  if(driversList){
    driversList.innerHTML = '';
    // elágazás példa: ha nincs driver, más szöveg jelenik meg
    if(drivers.length === 0){
      driversList.innerHTML = '<li>Nincs adatok</li>';
    } else {
      for(const d of drivers){
        const li = document.createElement('li');
        li.textContent = `${d.name} (${d.team}) — ${d.points} pont`;
        driversList.appendChild(li);
      }
    }
    const top = getTopDriver();
    const topEl = document.getElementById('topDriver');
    if(topEl) topEl.textContent = top ? `${top.name} — ${top.points} pont` : 'N/A';
  }

  // keresés és vezérlők index.html-hez
  const btnSearch = document.getElementById('btnSearch');
  if(btnSearch){
    btnSearch.addEventListener('click', ()=>{
      const q = document.getElementById('trackSearch').value;
      const idx = findTrackByName(q);
      const res = document.getElementById('searchResult');
      if(idx >= 0){
        res.textContent = `Találat: ${tracks[idx]} (index: ${idx})`;
      } else {
        res.textContent = 'Nincs találat.';
      }
    });
  }
  const btnCount = document.getElementById('btnCount');
  if(btnCount){
    btnCount.addEventListener('click', ()=>{
      const res = document.getElementById('searchResult');
      res.textContent = 'Pályák száma: ' + countTracks();
    });
  }

  // lando.html gomb
  const btnCalcPoints = document.getElementById('btnCalcPoints');
  if(btnCalcPoints){
    btnCalcPoints.addEventListener('click', ()=>{
      // példa pontok listája (egy szűrt listából)
      const lando = findDriverByName('Lando Norris');
      const el = document.getElementById('pointsResult');
      if(!lando){
        el.textContent = 'Nincs adat Lando-ról.';
        return;
      }
      // példa tömb: egy versenysorozat pontjai (aritmetika + ciklus)
      const racePoints = [25, 19, 18, 15, 12, 26, 18, 25, 18, 0, 25, 25, 24, 25, 0, 18, 6, 15]; // példaértékek
      let sum = 0;
      for(let p of racePoints){
        sum += p;
      }
      const avg = sum / racePoints.length;
      el.innerHTML = `Összpont: ${sum} <br>Átlag: ${avg.toFixed(2)} (versenyenként)`;
    });
  }

});
