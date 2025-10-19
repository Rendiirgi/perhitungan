const hariList = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
const tbody = document.getElementById("isiTabel");

hariList.forEach((hari, index) => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${hari}</td>
    <td><input type="number" id="pendapatan${index}" value="0" oninput="hitung()"></td>
    <td><input type="number" id="bensin${index}" value="0" oninput="hitung()"></td>
    <td><input type="number" id="makan${index}" value="0" oninput="hitung()"></td>
    <td id="bersih${index}">0</td>
  `;
  tbody.appendChild(row);
});

const ctx = document.getElementById("grafikPendapatan").getContext("2d");
let chart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: hariList,
    datasets: [{
      label: "Pendapatan Bersih per Hari (Rp)",
      data: [0, 0, 0, 0, 0, 0, 0],
      backgroundColor: "#ff8a50"
    }]
  },
  options: {
    responsive: true,
    scales: { y: { beginAtZero: true } }
  }
});

function hitung() {
  let totalPendapatan = 0, totalBensin = 0, totalMakan = 0, totalBersih = 0;
  let dataGrafik = [];

  hariList.forEach((hari, index) => {
    const pendapatan = parseInt(document.getElementById(`pendapatan${index}`).value) || 0;
    const bensin = parseInt(document.getElementById(`bensin${index}`).value) || 0;
    const makan = parseInt(document.getElementById(`makan${index}`).value) || 0;
    const bersih = pendapatan - (bensin + makan);

    document.getElementById(`bersih${index}`).innerText = bersih.toLocaleString("id-ID");

    totalPendapatan += pendapatan;
    totalBensin += bensin;
    totalMakan += makan;
    totalBersih += bersih;
    dataGrafik.push(bersih);
  });

  document.getElementById("totalPendapatan").innerText = totalPendapatan.toLocaleString("id-ID");
  document.getElementById("totalBensin").innerText = totalBensin.toLocaleString("id-ID");
  document.getElementById("totalMakan").innerText = totalMakan.toLocaleString("id-ID");
  document.getElementById("totalBersih").innerText = totalBersih.toLocaleString("id-ID");

  chart.data.datasets[0].data = dataGrafik;
  chart.update();
}

function resetData() {
  if (confirm("Yakin ingin menghapus semua data?")) {
    hariList.forEach((hari, index) => {
      document.getElementById(`pendapatan${index}`).value = 0;
      document.getElementById(`bensin${index}`).value = 0;
      document.getElementById(`makan${index}`).value = 0;
    });
    hitung();
  }
}

hitung(); // jalankan pertama kali