/* ==========================================
   1. LOGIKA LOGIN & MODAL (Halaman index.html)
   ========================================== */
function handleLogin() {
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    
    // dataPengguna diambil dari data.js
    const user = dataPengguna.find(u => u.email === email && u.password === pass);
    
    if (user) {
        window.location.href = "dashboard.html";
    } else {
        alert("email/password yang anda masukkan salah");
    }
}

function showModal(id) {
    document.getElementById(id).style.display = "block";
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(m => m.style.display = "none");
}


/* ==========================================
   2. LOGIKA DASHBOARD (Halaman dashboard.html)
   ========================================== */
function setGreeting() {
    const hour = new Date().getHours();
    const greetingElement = document.getElementById('greeting');
    
    // Pastikan elemen ini ada di dashboard.html
    if (greetingElement) {
        let text = "";
        if (hour >= 5 && hour < 11) text = "Selamat Pagi";
        else if (hour >= 11 && hour < 15) text = "Selamat Siang";
        else if (hour >= 15 && hour < 18) text = "Selamat Sore";
        else text = "Selamat Malam";
        
       greetingElement.innerText = text + ", Rekan Mahasiswa";
    }
}


/* ==========================================
   3. LOGIKA STOK (Halaman stok.html / Foto 6)
   ========================================== */
function renderStok() {
    const tbody = document.getElementById('stokBody');
    if (!tbody) return;

    tbody.innerHTML = "";
    // dataBahanAjar diambil dari data.js
    dataBahanAjar.forEach(item => {
        const row = `<tr>
            <td><img src="${item.cover}" width="50" alt="cover"></td>
            <td>${item.kodeBarang}</td>
            <td>${item.namaBarang}</td>
            <td>${item.stok}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

function addStokRow() {
    const tbody = document.getElementById('stokBody');
    const newRow = `<tr>
        <td>-</td>
        <td><input type="text" placeholder="Kode..."></td>
        <td><input type="text" placeholder="Nama Barang..."></td>
        <td><input type="number" value="0"></td>
    </tr>`;
    tbody.insertAdjacentHTML('beforeend', newRow);
}


/* ==========================================
   4. LOGIKA TRACKING (Halaman tracking.html)
   ========================================== */
function searchTracking() {
  const noDO = document.getElementById('noDO').value;
  const data = dataTracking[noDO]; // Mengambil data dari data.js
  const container = document.getElementById('resultTracking');

  if (data) {
    // 1. Buat Header Hasil
    let html = `
      <div style="margin-top: 20px; border-top: 2px solid #ccc; pt-3">
        <h3>Hasil untuk DO: ${noDO}</h3>
        <p><strong>Nama:</strong> ${data.nama}</p>
        <p><strong>Status:</strong> ${data.status}</p>
        <p><strong>Ekspedisi:</strong> ${data.ekspedisi}</p>
        <p><strong>Tanggal Kirim:</strong> ${data.tanggalKirim}</p>
        <p><strong>Total:</strong> ${data.total}</p>
        
        <h4>Riwayat Perjalanan:</h4>
        <ul style="list-style: none; padding-left: 0;">
    `;

    // 2. Loop untuk menampilkan array 'perjalanan'
    data.perjalanan.forEach(item => {
      html += `
        <li style="margin-bottom: 15px; border-left: 3px solid #f39c12; padding-left: 10px;">
          <small style="color: #666;">${item.waktu}</small><br>
          <span>${item.keterangan}</span>
        </li>
      `;
    });

    html += `</ul></div>`;
    
    // 3. Masukkan ke dalam HTML
    container.innerHTML = html;

  } else {
    alert("Nomor DO tidak ditemukan!");
    container.innerHTML = "";
  }
}
// Menjalankan fungsi greeting otomatis saat dashboard dibuka
if (window.location.pathname.includes("dashboard.html")) {
    window.onload = setGreeting;
}