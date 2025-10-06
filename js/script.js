document.addEventListener("DOMContentLoaded", function () {
  // 1. Ambil elemen formulir kontak
  const form = document.querySelector(".contact-form");

  // Pastikan formulir ditemukan sebelum melanjutkan
  if (!form) return;

  // 2. Buat elemen untuk menampilkan pesan feedback
  const feedbackMessage = document.createElement("div");
  feedbackMessage.style.marginTop = "20px";
  feedbackMessage.style.padding = "10px";
  feedbackMessage.style.borderRadius = "5px";
  feedbackMessage.style.textAlign = "center";
  feedbackMessage.style.display = "none"; // Sembunyikan secara default

  // Sisipkan pesan feedback tepat setelah formulir
  form.parentNode.insertBefore(feedbackMessage, form.nextSibling);

  // 3. Tambahkan Event Listener saat formulir disubmit
  form.addEventListener("submit", function (event) {
    // Mencegah pengiriman default HTML untuk sementara waktu
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');

    // Tampilkan pesan loading
    feedbackMessage.style.display = "block";
    feedbackMessage.style.backgroundColor = "#ffffcc"; // Kuning muda
    feedbackMessage.style.color = "#333";
    feedbackMessage.innerHTML =
      "<strong>Mengirim pesan Anda...</strong> Mohon tunggu sebentar.";

    // Nonaktifkan tombol untuk menghindari klik ganda
    submitButton.disabled = true;

    // Simulasi proses pengiriman (Formspree akan mengambil alih)
    // Kita gunakan timeout singkat untuk memberi waktu pengguna melihat pesan loading
    setTimeout(() => {
      // Tampilkan pesan sukses lokal
      feedbackMessage.style.backgroundColor = "#d4edda"; // Hijau muda
      feedbackMessage.style.color = "#155724";
      feedbackMessage.innerHTML =
        "<strong>Berhasil!</strong> Anda akan diarahkan ke halaman konfirmasi Formspree. Terima kasih.";

      // Lanjutkan pengiriman formulir ke Formspree
      // Ini akan memicu pengarahan ke formspree.io/thanks
      form.submit();
    }, 1500); // Tunggu 1.5 detik
  });
});
