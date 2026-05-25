// ==========================================
// 1. FITUR SERTIFIKAT (KEMBALI KE KODE AWAL)
// ==========================================
function openImage(imgSrc) {
    const viewer = document.getElementById('imageViewer');
    const viewerImg = document.getElementById('viewerImg');
    
    if (viewer && viewerImg) {
        viewerImg.src = imgSrc;
        viewer.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Kunci scroll latar belakang
    }
}

function closeImage() {
    const viewer = document.getElementById('imageViewer');
    if (viewer) {
        viewer.style.display = 'none';
        document.body.style.overflow = 'auto'; // Aktifkan scroll kembali
    }
}


// ==========================================
// 2. FITUR MODAL PROYEK DINAMIS
// ==========================================
let currentSlideIndex = 0;
let activeSlides = []; // Variabel global agar bisa diakses oleh fungsi slide

function openDynamicModal(element) {
    const modal = document.getElementById('globalProjectModal');
    const sliderContainer = document.getElementById('dynamicSliderContainer');
    
    if (!modal || !sliderContainer) return;

    // Ambil tombol navigasi panah
    const prevButton = modal.querySelector('.prev');
    const nextButton = modal.querySelector('.next');
    
    // Ambil daftar gambar dari atribut HTML
    const imagesString = element.getAttribute('data-images');
    if (!imagesString) return;
    
    // Pecah gambar menjadi Array
    activeSlides = imagesString.split(',');
    currentSlideIndex = 0; 
    
    // KONDISI UTAMA: Hilangkan tombol panah jika hanya ada 1 gambar proyek
    if (activeSlides.length <= 1) {
        if (prevButton) prevButton.style.display = 'none';
        if (nextButton) nextButton.style.display = 'none';
    } else {
        if (prevButton) prevButton.style.display = 'block';
        if (nextButton) nextButton.style.display = 'block';
    }
    
    // Bersihkan slider container lama
    sliderContainer.innerHTML = '';
    
    // Tumpuk gambar baru ke dalam container
    activeSlides.forEach((imageSrc, index) => {
        if (imageSrc.trim() === '') return;

        const img = document.createElement('img');
        img.src = imageSrc.trim();
        img.classList.add('modal-slide');
        
        if (index === 0) {
            img.classList.add('active');
        }
        sliderContainer.appendChild(img);
    });
    
    // Munculkan modal proyek
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeDynamicModal() {
    const modal = document.getElementById('globalProjectModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function changeDynamicSlide(direction) {
    const slides = document.getElementsByClassName("modal-slide");
    if (slides.length <= 1) return; // Proteksi jika gambar cuma 1, fungsi slide mati

    slides[currentSlideIndex].classList.remove("active");
    currentSlideIndex += direction;

    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    }
    if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }

    slides[currentSlideIndex].classList.add("active");
}


// ==========================================
// 3. LOGIKA DETEKSI KLIK DI LUAR BOX MODAL
// ==========================================
window.onclick = function(event) {
    const projectModal = document.getElementById('globalProjectModal');
    const certificateViewer = document.getElementById('imageViewer');
    
    // Tutup jika mengklik area gelap di luar box modal
    if (event.target === projectModal) {
        closeDynamicModal();
    }
    if (event.target === certificateViewer) {
        closeImage();
    }
}