/* Bu sitedeki tüm yat, fiyat ve ürün bilgileri kurgusaldır (okul projesi örneği). */
window.SITE = {
  company: 'Yankı Yacht Design',
  tagline: 'Exclusive Yacht Design and Engineering',
  person: 'Tuana SAYAN',
  role: 'Yat Tasarımcısı',
  phone: '+90 555 645 00 65',
  phoneHref: '+905556450065',
  email: 'info@yankiyachtdesign.com',
  address: 'Göcek Marina, Yat Limanı Cad. No:14',
  city: '48310 Fethiye/Muğla'
};

window.TYPES = {
  motor: 'Motor yat',
  sail: 'Yelkenli',
  cat: 'Katamaran',
  gulet: 'Gulet'
};

window.STYLES = {
  klasik: { ad: 'Klasik ahşap', agac: 'maun', agac2: 'tik', doseme: 'tik döşeme', kumas: 'krem keten ve lacivert deri', metal: 'cilalı pirinç', renk: 'bal rengi ve lacivert', isik: 'sıcak beyaz, kısılabilir LED',
    rooms: { salon: ['sal3', 'sal4'], mutfak: ['muf1', 'muf2'], kosk: ['kos1', 'pus1'], ana: ['kab4', 'kab1'], misafir: ['kab5', 'kab4'], banyo: ['ban1', 'ban6'], guverte: ['tik1', 'tik6', 'kok1'] } },
  modern: { ad: 'Modern, açık tonlu', agac: 'beyaz meşe', agac2: 'ceviz', doseme: 'açık meşe parke', kumas: 'bouclé ve gri nubuk', metal: 'fırçalı paslanmaz çelik', renk: 'krem ve gri', isik: 'gizli şerit LED',
    rooms: { salon: ['sal1', 'sal2'], mutfak: ['muf3', 'muf4'], kosk: ['kos1', 'pus3'], ana: ['kab2', 'kab3'], misafir: ['kab5', 'kab1'], banyo: ['ban3', 'ban4', 'ban5'], guverte: ['gun1', 'tik2', 'kok1'] } },
  sicak: { ad: 'Sıcak, çağdaş', agac: 'ceviz', agac2: 'tik', doseme: 'koyu meşe parke', kumas: 'bej keten ve konyak rengi deri', metal: 'mat bronz', renk: 'ceviz ve kum', isik: 'sıcak beyaz spot ve LED',
    rooms: { salon: ['sal2', 'sal4'], mutfak: ['muf2', 'muf3'], kosk: ['kos1', 'pus2'], ana: ['kab1', 'kab4'], misafir: ['kab3', 'kab2'], banyo: ['ban2', 'ban1'], guverte: ['tik4', 'tik5', 'gun1'] } }
};

window.SALES = [
  { id: 'poyraz', name: 'Poyraz', type: 'motor', style: 'modern', loa: 24.0, beam: 6.1, draft: 1.7, year: 2021, cabins: 4, guests: 8, price: 2480000, place: 'Göcek', tag: 'Yeni ilan', note: 'Flybridge, jeneratör ve stabilizatör sistemi yenilenmiş.',
    ext: ['mo1', 'mo3', 'mo10', 'mo9'], dnote: 'Salonu cephe camlarıyla arka güverteye açtık; yemek masası kapalı mekândan açık havaya kesintisiz uzanıyor.' },
  { id: 'yildiz', name: 'Yıldız', type: 'motor', style: 'sicak', loa: 32.0, beam: 7.4, draft: 2.1, year: 2020, cabins: 5, guests: 10, price: 5900000, place: 'Bodrum', tag: '', note: 'Üç kişilik mürettebat kabini, geniş arka güverte.',
    ext: ['mo6', 'mo8', 'mo7', 'mo5'], dnote: 'Ana kabin, geminin tüm genişliğini kullanan tek bir hacim; yatak başı panelinde ceviz ve bronz birlikte kullanıldı.' },
  { id: 'deniz-kizi', name: 'Deniz Kızı', type: 'motor', style: 'klasik', loa: 18.0, beam: 5.0, draft: 1.4, year: 2015, cabins: 3, guests: 6, price: 720000, place: 'Fethiye', tag: 'Fiyat düştü', note: '2024 refit: boya, elektronik ve klima yenilendi.',
    ext: ['mo2', 'mo4', 'mo9', 'mo10'], dnote: '2024 refit’inde iç mekân yeniden kaplandı; maun yüzeyler korunup döşemeler ve aydınlatma yenilendi.' },
  { id: 'mavi-yolcu', name: 'Mavi Yolcu', type: 'gulet', style: 'klasik', loa: 28.0, beam: 7.0, draft: 2.3, year: 2016, cabins: 5, guests: 10, price: 1350000, place: 'Göcek', tag: '', note: 'Ahşap tekne, mavi yolculuk için donatılmış.',
    ext: ['gu1', 'sa1', 'gu3', 'gu5'], dnote: 'Mavi yolculuk için tasarlandı: gündüz güvertede, gece kabinlerde geçen bir düzen. Salon, dışarıdaki yemek masasına yardımcı olur.' },
  { id: 'akdeniz-ruzgari', name: 'Akdeniz Rüzgârı', type: 'gulet', style: 'sicak', loa: 22.0, beam: 6.0, draft: 2.0, year: 2012, cabins: 4, guests: 8, price: 690000, place: 'Marmaris', tag: '', note: 'Yelken takımı 2023’te yenilendi.',
    ext: ['gu2', 'gu3', 'gu4', 'tik7'], dnote: 'Geleneksel gulet hatlarını koruyan bir yerleşim; kabinler iki sıra halinde, ortak banyolar kıç tarafta.' },
  { id: 'lodos', name: 'Lodos', type: 'sail', style: 'modern', loa: 15.2, beam: 4.4, draft: 2.2, year: 2018, cabins: 3, guests: 6, price: 285000, place: 'Göcek', tag: '', note: 'Seri yarış yelkenleri ve karbon direk.',
    ext: ['sa2', 'sa3', 'kok1', 'tik3'], dnote: 'Seyirde de kullanılabilecek, yelpazesiz ve sabitlenmiş mobilyalı iç mekân. Kokpit geniş tutuldu, ip düzeni dümenciye göre kuruldu.' },
  { id: 'gokce', name: 'Gökçe', type: 'sail', style: 'klasik', loa: 12.0, beam: 3.8, draft: 1.9, year: 2010, cabins: 2, guests: 5, price: 98000, place: 'Fethiye', tag: 'Fiyat düştü', note: 'İlk tekne için uygun, bakımı düzenli yapılmış.',
    ext: ['sa4', 'sa2', 'tik8', 'tik1'], dnote: 'Küçük ama düzenli bir iç mekân: her santimetre depolama olarak kullanıldı, ahşap yüzeyler orijinal halinde korunuyor.' },
  { id: 'kuzey-isigi', name: 'Kuzey Işığı', type: 'cat', style: 'modern', loa: 14.0, beam: 7.6, draft: 1.2, year: 2022, cabins: 4, guests: 8, price: 640000, place: 'Göcek', tag: 'Yeni ilan', note: 'Güneş panelleri ve lityum akü paketi var.',
    ext: ['ka1', 'ka2', 'ka3', 'ka5'], dnote: 'Her kabin kendi gövdesinde, salon ortada: katamaranın geniş genişliğini hem mahremiyet hem de ortak alan için kullandık.' }
];

window.CHARTER = [
  { id: 'poyraz', name: 'Poyraz', type: 'motor', loa: 24.0, cabins: 4, guests: 8, crew: 3, week: 38000, base: 'Göcek' },
  { id: 'mavi-yolcu', name: 'Mavi Yolcu', type: 'gulet', loa: 28.0, cabins: 5, guests: 10, crew: 4, week: 24000, base: 'Göcek' },
  { id: 'akdeniz-ruzgari', name: 'Akdeniz Rüzgârı', type: 'gulet', loa: 22.0, cabins: 4, guests: 8, crew: 3, week: 16500, base: 'Marmaris' },
  { id: 'kuzey-isigi', name: 'Kuzey Işığı', type: 'cat', loa: 14.0, cabins: 4, guests: 8, crew: 1, week: 9800, base: 'Göcek' },
  { id: 'lodos', name: 'Lodos', type: 'sail', loa: 15.2, cabins: 3, guests: 6, crew: 1, week: 4800, base: 'Göcek' }
];

window.DESTS = [
  { name: 'Göcek', photo: 'dgo1', text: 'Korunaklı koylar ve On İki Ada. Dalaman Havalimanı’ndan marinaya yaklaşık 25 dakika.' },
  { name: 'Fethiye', photo: 'gu5', text: 'Ölüdeniz, Kelebekler Vadisi ve Fethiye Körfezi’nin adaları.' },
  { name: 'Marmaris', photo: 'dma1', text: 'Bozburun ve Datça yarımadasına açılan geniş rota.' },
  { name: 'Bodrum', photo: 'dbo3', text: 'Gökova Körfezi ve Yunan adalarına yakın çıkış noktası.' }
];

window.PART_CATS = [
  'Motor ve şanzıman', 'Elektrik ve aydınlatma', 'Elektronik ve seyir', 'Güverte donanımı',
  'Halat ve palamar', 'Güvenlik ekipmanı', 'Su ve atık sistemleri', 'Boya ve bakım'
];

window.PARTS = [
  { code: 'MT-1042', name: 'Yakıt filtresi seti, dizel', cat: 'Motor ve şanzıman', stock: true },
  { code: 'MT-1107', name: 'Deniz suyu pompası çarkı', cat: 'Motor ve şanzıman', stock: true },
  { code: 'MT-1180', name: 'Pervane mili salmastra takımı', cat: 'Motor ve şanzıman', stock: false },
  { code: 'EL-2015', name: 'LED seyir fener seti', cat: 'Elektrik ve aydınlatma', stock: true },
  { code: 'EL-2088', name: 'Akü şarj cihazı, 12 V 40 A', cat: 'Elektrik ve aydınlatma', stock: true },
  { code: 'EN-3021', name: 'Dokunmatik harita plotteri, 9 inç', cat: 'Elektronik ve seyir', stock: false },
  { code: 'EN-3066', name: 'VHF telsiz, sabit, DSC’li', cat: 'Elektronik ve seyir', stock: true },
  { code: 'GD-4012', name: 'Paslanmaz çelik babalık, 250 mm', cat: 'Güverte donanımı', stock: true },
  { code: 'GD-4057', name: 'Elektrikli irgat, 1000 W', cat: 'Güverte donanımı', stock: false },
  { code: 'HP-5003', name: 'Üç kat örgülü palamar halatı, 16 mm', cat: 'Halat ve palamar', stock: true },
  { code: 'HP-5040', name: 'Usturmaça, 30 × 90 cm', cat: 'Halat ve palamar', stock: true },
  { code: 'GV-6008', name: 'Can yeleği, otomatik şişen, 150 N', cat: 'Güvenlik ekipmanı', stock: true },
  { code: 'GV-6031', name: 'Denizcilik yangın söndürücüsü, 2 kg', cat: 'Güvenlik ekipmanı', stock: true },
  { code: 'SU-7014', name: 'Tatlı su sepeti pompası, 12 V', cat: 'Su ve atık sistemleri', stock: true },
  { code: 'BB-8002', name: 'Zehirli olmayan karina boyası, 2,5 L', cat: 'Boya ve bakım', stock: true },
  { code: 'BB-8025', name: 'Tik güverte temizleyici, 1 L', cat: 'Boya ve bakım', stock: true }
];

window.SERVICES = [
  { id: 'tasarim', name: 'Yat tasarımı ve mühendislik', text: 'Gövde formu, stabilite, yapı hesapları ve iç mekân. İlk eskizden imalat çizimine kadar tek elden.', link: 'hizmetler.html#tasarim' },
  { id: 'satis', name: 'Alım satım danışmanlığı', text: 'İlan hazırlama, ekspertiz ve pazarlık. Alıcı ve satıcı için bağımsız görüş.', link: 'satilik.html' },
  { id: 'kiralama', name: 'Kiralama ve yönetim', text: 'Mürettebatlı ve mürettebatsız kiralama; sahibi için işletme ve bakım yönetimi.', link: 'kiralama.html' },
  { id: 'refit', name: 'Bakım, onarım ve refit', text: 'Kışlama, boya, makine dairesi yenileme ve iç mekân değişimleri.', link: 'hizmetler.html#refit' },
  { id: 'malzeme', name: 'Yat malzemesi ve yedek parça', text: 'Motor, elektrik, seyir ve güverte donanımı. Listede yoksa sizin için temin ederiz.', link: 'malzeme.html' }
];

window.STEPS = [
  { name: 'Ön görüşme', text: 'Yatı nasıl kullanacağınızı, bütçeyi ve takvimi birlikte netleştiririz.' },
  { name: 'Konsept', text: 'Genel yerleşim, siluet ve ilk hacim çalışmaları sunulur.' },
  { name: 'Mühendislik', text: 'Stabilite, yapı ve sistem hesapları yapılır; imalat çizimleri çıkarılır.' },
  { name: 'İnşa takibi', text: 'Tersanede imalat izlenir; denetim raporları düzenli paylaşılır.' },
  { name: 'Teslim', text: 'Deneme seyri, eksik listesi ve teslim belgeleri tamamlanır.' }
];
