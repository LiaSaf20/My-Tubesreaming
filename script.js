// Data Video (Bisa ditambah sesuai kebutuhan)
const videos = [
    // Kategori: Kartun
    { id: 'UfEylYX8xoY', title: 'Upin & Ipin - Kembara Pulau Part 1', category: 'kartun' },
    { id: 'lPJLIYJs-gw', title: 'Upin & Ipin - Kembara Pulau Part 2', category: 'kartun' },
    { id: 'EfWSAzXlvtc', title: 'Upin & Ipin - Kembara Pulau Part 3', category: 'kartun' },
    { id: 'AnxPeHsiBko', title: 'Upin & Ipin - Kembara Pulau Part 4', category: 'kartun' },
    { id: 'jCvSEuHms5M', title: 'Upin & Ipin - Kembara Pulau Part 5', category: 'kartun' },
    { id: 'BHChIpMo_ss', title: 'Upin & Ipin - Kembara Pulau Part 6', category: 'kartun' },
    { id: 'CDwkYzTvTAo', title: 'Upin & Ipin - Kembara Pulau Part 7', category: 'kartun' },

    // Kategori: Komedi
    { id: '2AeQyTyAYuw', title: 'Komedi Lucu Banget 1', category: 'komedi' },
    { id: 'YfJA_vIPbm4', title: 'Sketsa Komedi Malam', category: 'komedi' },
    { id: '698VZlzLtiw', title: 'Komedi Terlucu 3', category: 'komedi' },
    { id: 'Ej8QZVJCpww', title: 'Komedi Terlucu 4', category: 'komedi' },

    // Kategori: Film Horor
    { id: 'mhi0C5OvvG4', title: 'Film Horor Pendek - Teror', category: 'horor' },
    { id: '0nN_mbRmacc', title: 'Rumah Kosong Mencekam', category: 'horor' },
    { id: '-3UVwD1I-pg', title: 'Film Horor Mencekam 3', category: 'horor' },
    { id: 'RXkzaoi1OeY', title: 'Film Rumah Horor', category: 'horor'},

    // Kategori: Arabic
    { id: 'dbfm-VfMnXg', title: 'Arabic Music Hits', category: 'arabic' },
    { id: 'C3rKSM_p7hs', title: 'Padang Pasir Arabic', category: 'arabic' },
    { id: 'RYpGtqc-efk', title: 'Arabic Music / Content 3', category: 'arabic' },

];

// Mengambil elemen-elemen penting dari HTML
const videoGrid = document.getElementById('video-grid');
const searchInput = document.getElementById('main-search');

// Fungsi Menampilkan Video ke Grid (Dinamis)
function renderVideos(filteredVideos) {
    if (filteredVideos.length === 0) {
        videoGrid.innerHTML = `<p class="no-video">Video tidak ditemukan.</p>`;
        return;
    }

    // Buat HTML untuk setiap video
    videoGrid.innerHTML = filteredVideos.map(video => `
        <div class="video-card" onclick="openPlayer('${video.id}')">
            <div class="thumbnail-box">
                <img src="https://img.youtube.com/vi/${video.id}/mqdefault.jpg" alt="${video.title}" loading="lazy">
                <div class="play-overlay">
                    <i class="fas fa-play"></i>
                </div>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <p class="video-category">${video.category}</p>
            </div>
        </div>
    `).join('');
}

// Fungsi Buka Player (Modal Pop-up)
function openPlayer(id) {
    const modal = document.getElementById('player-modal');
    const content = document.getElementById('modal-content');
    
    // Masukkan iframe YouTube dengan autoplay aktif
    content.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    
    // Tampilkan modal dan matikan scroll website
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; 
}

// Fungsi Tutup Player
function closePlayer() {
    const modal = document.getElementById('player-modal');
    const content = document.getElementById('modal-content');
    
    // Kosongkan iframe agar video berhenti memutar
    content.innerHTML = '';
    
    // Sembunyikan modal dan hidupkan kembali scroll
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto'; 
}

// Fitur Pencarian Otomatis
searchInput.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    
    // Saring video berdasarkan judul atau kategori
    const filtered = videos.filter(v => 
        v.title.toLowerCase().includes(keyword) || 
        v.category.toLowerCase().includes(keyword)
    );
    
    renderVideos(filtered);
    
    // Ubah status tombol filter kembali ke "Semua" saat mengetik
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-category="all"]').classList.add('active');
});

// Fitur Filter Kategori Melalui Tombol
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Hapus tulisan dari kolom pencarian saat tombol diklik
        searchInput.value = '';

        // Atur status aktif pada tombol
        const activeBtn = document.querySelector('.filter-btn.active');
        if (activeBtn) activeBtn.classList.remove('active');
        btn.classList.add('active');
        
        // Saring berdasarkan kategori
        const cat = btn.dataset.category;
        const filtered = cat === 'all' ? videos : videos.filter(v => v.category === cat);
        
        renderVideos(filtered);
    });
});

// Jalankan fungsi untuk menampilkan semua video saat website pertama kali dibuka
document.addEventListener('DOMContentLoaded', () => {
    renderVideos(videos);
});