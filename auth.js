// حفظ المستخدم
function loginUser(name){
  localStorage.setItem("user", JSON.stringify({
    name: name,
    loggedIn: true
  }));
}

// جلب المستخدم
function getUser(){
  return JSON.parse(localStorage.getItem("user"));
}

// تسجيل خروج
function logout(){
  localStorage.removeItem("user");
  location.reload();
}
function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

function logout() {
  localStorage.removeItem("user");
  location.href = "index.html";
}

function renderAuth() {
  const authArea = document.getElementById("authArea");
  if (!authArea) return;

  const user = getUser();

  if (user && user.loggedIn) {
    authArea.innerHTML = `
      <div class="user-menu">
        <div class="avatar" onclick="toggleMenu()">
          👤 ${user.name}
        </div>

        <div class="dropdown" id="dropdownMenu">
          <a href="profile.html">الملف الشخصي</a>
          <a href="settings.html">الإعدادات</a>
          <a href="my-properties.html">إعلاناتي</a>
          <button onclick="logout()">تسجيل خروج</button>
        </div>
      </div>
    `;
  } else {
    authArea.innerHTML = `
      <a href="login.html" class="auth-btn login">دخول</a>
      <a href="register.html" class="auth-btn register">إنشاء حساب</a>
    `;
  }
}

function toggleMenu() {
  const menu = document.getElementById("dropdownMenu");
  if (!menu) return;

  menu.style.display =
    menu.style.display === "block" ? "none" : "block";
}

document.addEventListener("DOMContentLoaded", renderAuth);
function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

function renderAuth() {
  const authArea = document.getElementById("authArea");
  if (!authArea) return;

  const user = getUser();

  if (user && user.loggedIn) {
    authArea.innerHTML = `
      <div class="user-menu">
        <div class="avatar" onclick="toggleMenu()">
          👤 ${user.name}
        </div>

        <div class="dropdown" id="dropdownMenu">
          <a href="#">الملف الشخصي</a>
          <a href="#">الإعدادات</a>
          <button onclick="logout()">تسجيل خروج</button>
        </div>
      </div>
    `;
  } else {
    authArea.innerHTML = `
      <a href="login.html">دخول</a>
      <a href="register.html">إنشاء حساب</a>
    `;
  }
}

function logout() {
  localStorage.removeItem("user");
  location.href = "index.html";
}

function toggleMenu() {
  const menu = document.getElementById("dropdownMenu");
  if (!menu) return;

  menu.style.display = menu.style.display === "block" ? "none" : "block";
}