// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyD1SzPGurWmohpmdQiXu4fcGoGn9jZEM4s",
  authDomain: "insancemerlang-86b51.firebaseapp.com",
  projectId: "insancemerlang-86b51",
  storageBucket: "insancemerlang-86b51.firebasestorage.app",
  messagingSenderId: "639827268939",
  appId: "1:639827268939:web:935df08f7dd741e80344ce"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const siswaCollection = collection(db, "Biodata");

// =======================
// SIMPAN DATA BARU
// =======================

export async function TambahBiodataSiswa() {

  const NamaLengkap = document.getElementById('NamaLengkap').value;
  const Jeniskelamin = document.getElementById('Jeniskelamin').value;
  const Tanggallahir = document.getElementById('Tanggallahir').value;
  const Agama = document.getElementById('Agama').value;
  const Hobi = document.getElementById('Hobi').value;
  const Citacita = document.getElementById('Citacita').value;
  const Alamat = document.getElementById('Alamat').value;
  const Notlp = document.getElementById('Notlp').value;

  await addDoc(siswaCollection, {
    NamaLengkap,
    Jeniskelamin,
    Tanggallahir,
    Agama,
    Hobi,
    Citacita,
    Alamat,
    Notlp
  });

  alert("Data berhasil disimpan!");
  window.location.href = "daftar.html";
}

// =======================
// TAMPILKAN DATA
// =======================

export async function tampilkanDaftarSiswa() {
  const snapshot = await getDocs(siswaCollection);
  const tabel = document.getElementById("tabelData");
  tabel.innerHTML = "";

  snapshot.forEach((docItem) => {
    const data = docItem.data();
    const id = docItem.id;

    const baris = document.createElement("tr");

    baris.innerHTML = `
      <td>${data.NamaLengkap}</td>
      <td>${data.Jeniskelamin}</td>
      <td>${data.Tanggallahir}</td>
      <td>${data.Agama}</td>
      <td>${data.Hobi}</td>
      <td>${data.Citacita}</td>
      <td>${data.Alamat}</td>
      <td>${data.Notlp}</td>
      <td>
        <a href="edit.html?id=${id}" class="button edit">Edit</a>
        <button class="button delete" onclick="hapusSiswa('${id}')">Hapus</button>
      </td>
    `;

    tabel.appendChild(baris);
  });
}



export async function hapusSiswa(id) {
  if (!confirm("Yakin ingin menghapus data ini?")) return;

  await deleteDoc(doc(db, "Biodata", id));
  tampilkanDaftarSiswa();
}



window.TambahBiodataSiswa = TambahBiodataSiswa;
window.tampilkanDaftarSiswa = tampilkanDaftarSiswa;
window.hapusSiswa = hapusSiswa;