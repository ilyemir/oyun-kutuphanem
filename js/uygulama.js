function oyunlariGetir() {
    const kayitliOyunlar = localStorage.getItem('oyunKutuphanem');
    return kayitliOyunlar ? JSON.parse(kayitliOyunlar) : [];
}

function oyunlariKaydet(oyunListesi) {
    localStorage.setItem('oyunKutuphanem', JSON.stringify(oyunListesi));
}

function oyunEkle(baslik, kategori, platform, durum, puan, not) {
    const oyunlar = oyunlariGetir();

    const yeniOyun = {
        id: Date.now(),
        baslik: baslik,
        kategori: kategori,
        platform: platform || 'PC',
        durum: durum,
        puan: puan !== '' && puan !== null ? Number(puan) : null,
        not: not || '',
        favori: false
    };

    oyunlar.push(yeniOyun);
    oyunlariKaydet(oyunlar);
}

function oyunSil(oyunId) {
    let oyunlar = oyunlariGetir();
    oyunlar = oyunlar.filter(oyun => oyun.id !== oyunId);
    oyunlariKaydet(oyunlar);
}

function oyunDurumGuncelle(oyunId, yeniDurum) {
    const oyunlar = oyunlariGetir();
    const oyun = oyunlar.find(o => o.id === oyunId);
    if (oyun) {
        oyun.durum = yeniDurum;
        oyunlariKaydet(oyunlar);
    }
}

function oyunPuanGuncelle(oyunId, yeniPuan) {
    const oyunlar = oyunlariGetir();
    const oyun = oyunlar.find(o => o.id === oyunId);
    if (oyun) {
        const sayisalPuan = Number(yeniPuan);
        if (yeniPuan === '' || isNaN(sayisalPuan)) {
            oyun.puan = null;
        } else if (sayisalPuan >= 1 && sayisalPuan <= 10) {
            oyun.puan = sayisalPuan;
        }
        oyunlariKaydet(oyunlar);
    }
}

function oyunFavoriDegistir(oyunId) {
    const oyunlar = oyunlariGetir();
    const oyun = oyunlar.find(o => o.id === oyunId);
    if (!oyun) return false;

    if (!oyun.favori) {
        const mevcutFavoriSayisi = oyunlar.filter(o => o.favori).length;
        if (mevcutFavoriSayisi >= 4) {
            alert('Vitrin için en fazla 4 favori oyun seçebilirsiniz.');
            return false;
        }
        oyun.favori = true;
    } else {
        oyun.favori = false;
    }

    oyunlariKaydet(oyunlar);
    return true;
}

function ornekOyunlariYukle() {
    const mevcutOyunlar = oyunlariGetir();
    const mevcutFavoriSayisi = mevcutOyunlar.filter(o => o.favori).length;
    const baslangicZamani = Date.now();

    const ornekListe = [
        {
            id: baslangicZamani + 1,
            baslik: 'The Witcher 3: Wild Hunt',
            kategori: 'RPG, Açık Dünya',
            platform: 'PC',
            durum: 'Bitti',
            puan: 10,
            not: 'Ana hikaye, Hearts of Stone ve Blood and Wine ek paketleri %100 tamamlandı.',
            favori: mevcutFavoriSayisi === 0
        },
        {
            id: baslangicZamani + 2,
            baslik: 'Red Dead Redemption 2',
            kategori: 'Açık Dünya, Aksiyon-Macera',
            platform: 'PC',
            durum: 'Bitti',
            puan: 10,
            not: 'Atmosferi ve karakter derinliğiyle başyapıt seviyesinde.',
            favori: mevcutFavoriSayisi === 0
        },
        {
            id: baslangicZamani + 3,
            baslik: 'Cyberpunk 2077',
            kategori: 'RPG, Aksiyon',
            platform: 'PC',
            durum: 'Bitti',
            puan: 9,
            not: 'Phantom Liberty genişleme paketi ve 2.1 güncellemesi ile bitirildi.',
            favori: mevcutFavoriSayisi === 0
        },
        {
            id: baslangicZamani + 4,
            baslik: 'Celeste',
            kategori: 'Indie, Platform',
            platform: 'PC',
            durum: 'Bitti',
            puan: 9,
            not: 'B-Side bölümleri ve müzikleri inanılmaz iyi.',
            favori: mevcutFavoriSayisi === 0
        },
        {
            id: baslangicZamani + 5,
            baslik: 'The Last of Us Part I',
            kategori: 'Aksiyon-Macera, Hayatta Kalma',
            platform: 'PlayStation',
            durum: 'Bitti',
            puan: 9,
            not: 'Anlatı temposu ve sahne geçişleri kusursuz.',
            favori: false
        },
        {
            id: baslangicZamani + 6,
            baslik: 'God of War Ragnarök',
            kategori: 'Aksiyon-Macera',
            platform: 'PlayStation',
            durum: 'Bitti',
            puan: 8,
            not: 'Dövüş mekanikleri ve boss savaşları çok tatmin edici.',
            favori: false
        },
        {
            id: baslangicZamani + 7,
            baslik: 'Metro Exodus Enhanced Edition',
            kategori: 'FPS, Açık Dünya, Hayatta Kalma',
            platform: 'PC',
            durum: 'Oynanıyor',
            puan: 8,
            not: 'Hazar Denizi bölümü devam ediyor, atmosfer çok gergin.',
            favori: false
        },
        {
            id: baslangicZamani + 8,
            baslik: 'Detroit: Become Human',
            kategori: 'İnteraktif Drama, Macera',
            platform: 'PC',
            durum: 'Bitti',
            puan: 8,
            not: 'Farklı sonları görmek için ikinci kez oynandı.',
            favori: false
        },
        {
            id: baslangicZamani + 9,
            baslik: 'Hollow Knight',
            kategori: 'Metroidvania, Indie',
            platform: 'Nintendo',
            durum: 'Oynanıyor',
            puan: 8,
            not: 'Deepnest haritası keşfediliyor.',
            favori: false
        },
        {
            id: baslangicZamani + 10,
            baslik: 'Omori',
            kategori: 'Indie, Psikolojik Korku, RPG',
            platform: 'PC',
            durum: 'Bitti',
            puan: 9,
            not: 'Hikaye kurgusu ve sanat tarzı çok etkileyici.',
            favori: false
        },
        {
            id: baslangicZamani + 11,
            baslik: 'Hades',
            kategori: 'Roguelike, Aksiyon, Indie',
            platform: 'Nintendo',
            durum: 'Bitti',
            puan: 7,
            not: 'Hızlı tempolu, kısa molalarda oynamak için birebir.',
            favori: false
        },
        {
            id: baslangicZamani + 12,
            baslik: 'Forza Horizon 5',
            kategori: 'Yarış, Açık Dünya',
            platform: 'Xbox',
            durum: 'Oynanıyor',
            puan: 7,
            not: 'Haftalık sezon görevleri yapılıyor.',
            favori: false
        },
        {
            id: baslangicZamani + 13,
            baslik: 'Watch Dogs 2',
            kategori: 'Açık Dünya, Aksiyon, Gizlilik',
            platform: 'PC',
            durum: 'Bitti',
            puan: 6,
            not: 'Açık dünya etkinlikleri keyifli ama hikaye ortalama.',
            favori: false
        },
        {
            id: baslangicZamani + 14,
            baslik: 'Brawl Stars',
            kategori: 'Mobil, Aksiyon, Çok Oyunculu',
            platform: 'Mobil',
            durum: 'Oynanıyor',
            puan: 5,
            not: 'Arkadaşlarla rekabetçi maçlar için yüklü.',
            favori: false
        },
        {
            id: baslangicZamani + 15,
            baslik: 'Baldur\'s Gate 3',
            kategori: 'CRPG, Strateji',
            platform: 'PC',
            durum: 'İstek Listesi',
            puan: null,
            not: 'Finaller bittikten sonra başlanacak.',
            favori: false
        },
        {
            id: baslangicZamani + 16,
            baslik: 'Elden Ring',
            kategori: 'Souls-like, Aksiyon RPG',
            platform: 'PlayStation',
            durum: 'İstek Listesi',
            puan: null,
            not: 'Shadow of the Erdtree paketi ile birlikte alınacak.',
            favori: false
        }
    ];

    oyunlariKaydet(mevcutOyunlar.concat(ornekListe));
}

function temayiUygula() {
    const kayitliTema = localStorage.getItem('oyunKutuphanemTema');
    const temaButonu = document.getElementById('temaButonu');

    if (kayitliTema === 'acik') {
        document.body.classList.add('acik-tema');
        if (temaButonu) {
            temaButonu.textContent = 'Koyu Tema';
        }
    } else {
        document.body.classList.remove('acik-tema');
        if (temaButonu) {
            temaButonu.textContent = 'Açık Tema';
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    temayiUygula();
    const temaButonu = document.getElementById('temaButonu');
    if (temaButonu) {
        temaButonu.addEventListener('click', function() {
            document.body.classList.toggle('acik-tema');
            const acikMi = document.body.classList.contains('acik-tema');
            localStorage.setItem('oyunKutuphanemTema', acikMi ? 'acik' : 'koyu');
            temaButonu.textContent = acikMi ? 'Koyu Tema' : 'Açık Tema';
        });
    }
});