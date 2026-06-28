
function getProperties() {
  return JSON.parse(localStorage.getItem("properties")) || [];
}

function saveProperties(data) {
  localStorage.setItem("properties", JSON.stringify(data));
}

// عرض العقارات
function renderProperties() {
  const grid = document.getElementById("grid");
  if (!grid) return;

  const data = getProperties();

  grid.innerHTML = "";

  data.forEach(p => {

    // حماية من البيانات الفارغة
    if(!p.id || !p.title) return;

    grid.innerHTML += `
      <div class="card" onclick="goToDetails('${p.id}')">

        <div class="card-image">
          <img src="${p.image || 'https://placehold.co/400x300'}">
        </div>

        <div class="card-content">
          <h3>${p.title}</h3>
          <p>${p.city || ''}</p>
          <div class="price">${p.price || ''}</div>
        </div>

      </div>
    `;
  });
}

// الانتقال للتفاصيل
function goToDetails(id){
  window.location.href = "details.html?id=" + id;
}

// تشغيل بعد تحميل الصفحة
document.addEventListener("DOMContentLoaded", renderProperties);
function getProperties(){
  return JSON.parse(localStorage.getItem("properties")) || [];
}

function renderCards(data, gridId = "grid"){

  const grid = document.getElementById(gridId);
  if(!grid) return;

  grid.innerHTML = "";

  if(data.length === 0){
    grid.innerHTML = "<p style='text-align:center'>لا توجد نتائج 😢</p>";
    return;
  }

  data.forEach(p => {
    grid.innerHTML += `
      <div class="card" onclick="goToDetails(${p.id})">
        <div class="card-image">
          <img src="${p.image}">
        </div>
        <div class="card-content">
          <h3>${p.title}</h3>
          <p>${p.city}</p>
          <div class="price">${p.price}</div>
        </div>
      </div>
    `;
  });
}

// 🔥 بحث لحظي
function enableLiveSearch(){

  const input = document.querySelector(".search-box input");
  if(!input) return;

  input.addEventListener("input", () => {

    const query = input.value.toLowerCase();
    const data = getProperties();

    const filtered = data.filter(p => {

      return (
        p.title?.toLowerCase().includes(query) ||
        p.city?.toLowerCase().includes(query) ||
        p.type?.toLowerCase().includes(query)
      );
    });

    renderCards(filtered);
  });
}
function getProperties(){
  return JSON.parse(localStorage.getItem("properties")) || [];
}

// عرض موحد
function renderProperties(data){

  const grid = document.getElementById("grid");
  if(!grid) return;

  grid.innerHTML = "";

  data.forEach(p => {
    grid.innerHTML += `
      <div class="card" onclick="goToDetails(${p.id})">
        <div class="card-image">
          <img src="${p.image}">
        </div>
        <div class="card-content">
          <h3>${p.title}</h3>
          <p>${p.city}</p>
          <div class="price">${p.price}</div>
        </div>
      </div>
    `;
  });
}

// 🔥 البحث اللحظي الحقيقي
function enableLiveSearch(){

  const input = document.querySelector(".search-box input");
  if(!input) return;

  input.addEventListener("input", () => {

    const q = input.value.toLowerCase();
    const data = getProperties();

    const filtered = data.filter(p =>
      (p.title || "").toLowerCase().includes(q) ||
      (p.city || "").toLowerCase().includes(q) ||
      (p.type || "").toLowerCase().includes(q)
    );

    renderProperties(filtered);
  });
}

// تشغيل
document.addEventListener("DOMContentLoaded", () => {
  enableLiveSearch();
  renderProperties(getProperties());
});