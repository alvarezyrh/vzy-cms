(function () {
  'use strict';

  var translations = {
    'Beranda': 'Home',
    'Tentang': 'About',
    'Tentang Solnovis': 'About Solnovis',
    'Komoditas': 'Commodities',
    'Proses': 'Process',
    'Proses perdagangan': 'Trading process',
    'Blog': 'Blog',
    'Kontak': 'Contact',
    'Hubungi Kami': 'Contact Us',
    'Jelajahi': 'Explore',
    'Katalog Komoditas': 'Commodity Catalog',
    'Jelajahi rempah dan hasil pertanian. Ketersediaan, spesifikasi, dan volume dikonfirmasi untuk setiap permintaan.': 'Explore spices and agricultural products. Availability, specifications, and volumes are confirmed for each inquiry.',
    'Wawasan Solnovis': 'Solnovis Insights',
    'Catatan tentang hasil bumi dan perdagangan.': 'Insights on natural produce and trade.',
    'Enam artikel tentang komoditas pertanian Indonesia, penanganan mutu, potensi rempah dan perkebunan, serta persiapan perdagangan lintas negara.': 'Six articles on Indonesian agricultural commodities, quality handling, spice and plantation potential, and cross-border trade preparation.',
    'Baca artikel': 'Read article',
    'Kembali ke Blog': 'Back to Blog',
    'Artikel lainnya': 'Other articles',
    'Menit baca': 'min read',
    'Minta Penawaran': 'Request a Quote',
    'Estimasi volume': 'Estimated volume',
    'Kirim pertanyaan ke WhatsApp': 'Send inquiry via WhatsApp',
    'Tutup': 'Close',
    'Bringing Nature’s Finest to the World. Mitra sourcing dan trading komoditas dari Indonesia.': 'Bringing Nature’s Finest to the World. An Indonesian sourcing and trading partner.',
    'Rempah-rempah': 'Spices',
    'Hasil pertanian': 'Agricultural products',
    'Diskusikan kebutuhan': 'Discuss your needs',
    'Halaman kontak': 'Contact page',
    'Bekasi, Indonesia': 'Bekasi, Indonesia',
    'Product Highlight · Papua, Indonesia': 'Product Highlight · Papua, Indonesia',
    'Gourmet Planifolia Vanilla': 'Gourmet Planifolia Vanilla',
    'Grade A+ / Luxury vanilla beans with a rich, creamy aroma and subtle caramel and floral notes.': 'Grade A+ / Luxury vanilla beans with a rich, creamy aroma and subtle caramel and floral notes.',
    'Aroma & process': 'Aroma & process',
    'Premium Indonesian Ingredient': 'Premium Indonesian Ingredient',
    'Fully ripe beans, traditionally hot-water scalded, sun cured, then conditioned for three months. Batch COA/ROA and export specifications must be reconfirmed.': 'Fully ripe beans, traditionally hot-water scalded, sun cured, then conditioned for three months. Batch COA/ROA and export specifications must be reconfirmed.',
    'Botanical name': 'Botanical name',
    'Origin': 'Origin',
    'Vanilla Planifolia': 'Vanilla Planifolia',
    'Papua, Indonesia': 'Papua, Indonesia',
    'Mitra sourcing dan trading komoditas dari Indonesia.': 'An Indonesian commodity sourcing and trading partner.',
    'From Indonesia to the World.': 'From Indonesia to the World.',
    'Tentang Solnovis': 'About Solnovis',
    'Tentang': 'About',
    'Proses Perdagangan': 'Our Trading Process',
    'Kontak Solnovis': 'Contact Solnovis',
    'Kontak': 'Contact',
    'Komoditas Pilihan': 'Featured Commodities',
    'Komoditas Indonesia': 'Indonesian Commodities',
    'Catatan Perdagangan': 'Trade Insights',
    'Cara Kami Bermitra': 'How We Partner',
    'Dari Permintaan ke Pengiriman': 'From Inquiry to Delivery',
    'Mari Terhubung': 'Let’s Connect',
    'Berbasis di Indonesia': 'Based in Indonesia',
    'Cara Kami Membangun Kepercayaan': 'How We Build Trust',
    'Identitas Perusahaan': 'Company Profile',
    'Agar Kami Dapat Membantu': 'How We Can Help',
    'Siapkan Informasi': 'Prepare Your Information',
    'Komitmen Solnovis': 'The Solnovis Commitment',
    'Empat Tahap Kemitraan': 'Four Partnership Steps',
    'Kayu Manis': 'Cinnamon',
    'Lada': 'Pepper',
    'Cengkeh dan Pala': 'Cloves and Nutmeg',
    'Jahe dan Kunyit': 'Ginger and Turmeric',
    'Kapulaga': 'Cardamom',
    'Gourmet Planifolia Vanilla': 'Gourmet Planifolia Vanilla',
    'Biji-bijian': 'Grains',
    'Buah dan Sayuran': 'Fruits and Vegetables',
    'Umbi-umbian': 'Tubers',
    'Gambaran Produk': 'Product Overview',
    'Bentuk Produk & Aplikasi': 'Product Forms & Applications',
    'Aroma & Rasa': 'Aroma & Flavour',
    'Aplikasi yang Direkomendasikan': 'Recommended Applications',
    'Vanila': 'Vanilla',
    'Estimasi volume': 'Estimated volume',
    'Nama Anda': 'Your Name',
    'WhatsApp / Nomor HP': 'WhatsApp / Phone Number',
    'Catatan (opsional)': 'Notes (optional)',
    'Kirim pertanyaan ke WhatsApp': 'Send inquiry via WhatsApp',
    'Penawaran': 'Quote',
    'Pilih bahasa': 'Choose language',
    'Bahasa Indonesia': 'Indonesian',
    'Hubungi tim': 'Contact our team',
    'Mitra strategis dari sumber hingga perdagangan.': 'A strategic partner from sourcing to trade.',
    'Menghubungkan hasil bumi Indonesia dengan peluang dunia.': 'Connecting Indonesian produce with global opportunities.',
    'Berangkat dari Indonesia, PT Solnovis Main Global memiliki visi menjadi salah satu mitra utama ekspor-impor rempah dan komoditas pertanian Indonesia—dengan sourcing terarah, komunikasi terbuka, spesifikasi yang jelas, dan perhatian pada kebutuhan setiap pasar.': 'Based in Indonesia, PT Solnovis Main Global aims to become a leading partner for the export and import of Indonesian spices and agricultural commodities—with focused sourcing, open communication, clear specifications, and attention to each market’s needs.',
    'Berangkat dari potensi hasil bumi Indonesia.': 'Rooted in the potential of Indonesia’s natural produce.',
    'Mitra strategis dari sumber hingga perdagangan.': 'A strategic partner from sourcing to trade.',
    'Solnovis hadir untuk mengambil peran strategis dalam menghubungkan pemasok lokal dengan kebutuhan pembeli di pasar domestik dan internasional. Fokus kami mencakup sourcing, pencocokan spesifikasi, serta koordinasi proses perdagangan sesuai kesepakatan para pihak.': 'Solnovis plays a strategic role in connecting local suppliers with buyer requirements in domestic and international markets. Our work includes sourcing, matching specifications, and coordinating trade processes as agreed by the parties.',
    'Kami membangun posisi sebagai mitra utama yang dapat diandalkan dengan memahami kebutuhan produk secara rinci dan mengonfirmasi ketersediaan sebelum penawaran. Setiap komoditas, musim pasok, mutu, kemasan, dan persyaratan tujuan perlu ditinjau untuk permintaan yang bersangkutan.': 'We aim to be a trusted primary partner by understanding product requirements in detail and confirming availability before making an offer. Commodity, supply season, quality, packaging, and destination requirements are reviewed for each inquiry.',
    'Pelajari pendekatan kerja kami': 'Learn how we work',
    'Fokus pada proses yang dapat dipahami bersama.': 'Focused on processes everyone can understand.',
    'Perdagangan lintas negara memerlukan kejelasan kebutuhan dan koordinasi antara pembeli, pemasok, serta mitra logistik.': 'Cross-border trade requires clear requirements and coordination among buyers, suppliers, and logistics partners.',
    'Berangkat dari kebutuhan': 'Start with your requirements',
    'Produk, bentuk, spesifikasi, volume, kemasan, jadwal, dan pasar tujuan menjadi dasar awal pembahasan.': 'Product, form, specifications, volume, packaging, schedule, and destination market are the starting point for discussion.',
    'Terbuka pada konfirmasi': 'Confirm every detail',
    'Ketersediaan, asal pasok, parameter mutu, dan dokumen yang diperlukan dibahas serta diverifikasi sesuai komoditas.': 'Availability, sourcing origin, quality parameters, and required documents are discussed and verified for each commodity.',
    'Tim dan badan usaha di balik Solnovis.': 'The people and company behind Solnovis.',
    'Berbasis di Bekasi, Jawa Barat, PT Solnovis Main Global mengembangkan kemitraan perdagangan komoditas Indonesia.': 'Based in Bekasi, West Java, PT Solnovis Main Global builds trading partnerships for Indonesian commodities.',
    'Hubungi tim kami untuk membahas sourcing, ketersediaan produk, dan kebutuhan perdagangan.': 'Contact our team to discuss sourcing, product availability, and trading requirements.',
    'Mari mulai dengan kebutuhan yang spesifik.': 'Let’s start with specific requirements.',
    'Kenali komoditas yang dapat dibahas bersama jaringan sourcing Solnovis.': 'Explore commodities that can be discussed through Solnovis’s sourcing network.',
    'Lihat komoditas': 'Explore commodities',
    'Proses Perdagangan': 'Trading Process',
    'Alur yang jelas, dari kebutuhan hingga koordinasi pengiriman.': 'A clear process, from requirements to shipment coordination.',
    'Solnovis membantu mempertemukan kebutuhan pembeli dengan kemungkinan sumber pasok dan menyelaraskan informasi transaksi. Tahapan, tanggung jawab, serta persyaratan dikonfirmasi untuk setiap komoditas dan pasar tujuan.': 'Solnovis helps match buyer requirements with potential supply sources and align transaction information. Steps, responsibilities, and requirements are confirmed for each commodity and destination market.',
    'Setiap keputusan dibangun dari informasi yang terkonfirmasi.': 'Every decision is based on confirmed information.',
    'Ruang lingkup layanan dan pelaksanaan akhir mengikuti kesepakatan antara pihak-pihak yang terlibat.': 'The scope of service and final execution follow the agreement among the parties involved.',
    'TAHAP 01': 'STEP 01',
    'TAHAP 02': 'STEP 02',
    'TAHAP 03': 'STEP 03',
    'TAHAP 04': 'STEP 04',
    'Pahami kebutuhan': 'Understand the requirements',
    'Tentukan jenis komoditas, bentuk produk, spesifikasi mutu, estimasi volume, kemasan, jadwal, dan negara tujuan.': 'Specify the commodity, product form, quality requirements, estimated volume, packaging, schedule, and destination country.',
    'Jajaki sumber pasok': 'Explore supply sources',
    'Solnovis meninjau kemungkinan sourcing dan mengonfirmasi ketersediaan, asal, serta karakter produk untuk permintaan tersebut.': 'Solnovis explores sourcing options and confirms availability, origin, and product characteristics for the inquiry.',
    'Selaraskan spesifikasi': 'Align specifications',
    'Pembeli dan pemasok membahas acuan mutu, kebutuhan sampel atau pemeriksaan, kemasan, dokumen, dan ketentuan transaksi.': 'The buyer and supplier discuss quality benchmarks, samples or inspection, packaging, documents, and transaction terms.',
    'Koordinasikan pemenuhan': 'Coordinate fulfillment',
    'Setelah kesepakatan, pihak terkait mengatur persiapan produk, serah terima, dan logistik sesuai pembagian tanggung jawab.': 'Once agreed, the parties arrange product preparation, handover, and logistics according to their assigned responsibilities.',
    'Detail awal membantu percakapan berjalan efektif.': 'Initial details help make discussions productive.',
    'Semakin terarah brief kebutuhan, semakin mudah mengidentifikasi hal yang perlu dikonfirmasi sebelum penawaran.': 'A clearer brief makes it easier to identify what must be confirmed before an offer is prepared.',
    'Komoditas dan kondisi': 'Commodity and condition',
    'Sertakan jenis, varietas jika relevan, bentuk (segar, kering, utuh, atau olahan), asal yang diharapkan, dan contoh visual bila tersedia.': 'Include the type, variety if relevant, form (fresh, dried, whole, or processed), preferred origin, and a visual reference if available.',
    'Parameter penerimaan': 'Acceptance parameters',
    'Jelaskan ukuran, kondisi, kadar air atau atribut lain yang penting untuk komoditas, metode pemeriksaan, dan toleransi yang disepakati.': 'Describe size, condition, moisture content or other relevant attributes, inspection method, and agreed tolerances.',
    'Volume dan tujuan': 'Volume and destination',
    'Sampaikan estimasi volume, frekuensi, kemasan, jadwal, negara tujuan, serta dokumen atau persyaratan pembeli yang sudah diketahui.': 'Provide estimated volume, frequency, packaging, schedule, destination country, and any known buyer documentation or requirements.',
    'Transparan pada hal yang sudah pasti dan yang perlu dicek.': 'Clear about what is confirmed and what still needs checking.',
    'Harga, ketersediaan, sertifikasi, standar, dan kelengkapan dokumen tidak dianggap sama untuk semua produk. Setiap persyaratan dikonfirmasi berdasarkan komoditas serta regulasi pasar tujuan.': 'Pricing, availability, certifications, standards, and documentation are not assumed to be the same for every product. Requirements are confirmed for each commodity and destination-market regulation.',
    'Siap membicarakan kebutuhan Anda?': 'Ready to discuss your requirements?',
    'Tim Solnovis dapat memulai dari spesifikasi produk dan pasar tujuan.': 'The Solnovis team can start with your product specifications and destination market.',
    'Mulai diskusi': 'Start a discussion',
    'Mari bicarakan kebutuhan komoditas Anda.': 'Let’s discuss your commodity requirements.',
    'Bagikan produk yang dicari, spesifikasi, estimasi volume, kemasan, jadwal, dan pasar tujuan. Tim kami akan meninjau informasi awal untuk menentukan langkah pembahasan berikutnya.': 'Share the product you are looking for, specifications, estimated volume, packaging, schedule, and destination market. Our team will review the details and propose next steps.',
    'Mulai dari percakapan yang jelas.': 'Start with a clear conversation.',
    'Hubungi kami melalui email atau WhatsApp untuk berdiskusi tentang sourcing rempah, komoditas pertanian, kebutuhan pembeli, dan koordinasi perdagangan.': 'Contact us by email or WhatsApp to discuss spice sourcing, agricultural commodities, buyer requirements, and trade coordination.',
    'Sertakan informasi berikut saat menghubungi.': 'Include the following information when you contact us.',
    'Brief yang terarah membantu kami memahami kebutuhan dan menghindari asumsi atas ketersediaan atau persyaratan produk.': 'A clear brief helps us understand your needs and avoid assumptions about product availability or requirements.',
    'Produk yang dicari': 'Product you are looking for',
    'Nama komoditas, bentuk, spesifikasi mutu, asal jika ada preferensi, serta foto atau sampel pembanding bila tersedia.': 'Commodity name, form, quality specifications, preferred origin if any, and reference photos or samples if available.',
    'Volume dan penanganan': 'Volume and handling',
    'Estimasi jumlah, frekuensi kebutuhan, kemasan, jadwal, dan metode serah terima yang diharapkan.': 'Estimated quantity, order frequency, packaging, schedule, and preferred handover method.',
    'Pasar tujuan': 'Destination market',
    'Negara atau wilayah tujuan, standar pembeli, dan dokumen yang diketahui perlu disiapkan untuk transaksi tersebut.': 'Destination country or region, buyer standards, and any known documents required for the transaction.',
    'Kirim kebutuhan Anda langsung melalui email.': 'Send your requirements directly by email.',
    'Untuk pesan yang lebih cepat, hubungi Founder atau Co-Founder via WhatsApp.': 'For a faster response, contact the Founder or Co-Founder via WhatsApp.',
    'Kirim email': 'Send an email',
    'Berkomitmen pada proses yang dapat dipahami bersama.': 'Committed to processes everyone can understand.',
    'Menghubungkan hasil bumi dengan peluang global.': 'Connecting natural produce with global opportunities.',
    'Mitra ekspor-impor, sourcing, dan perdagangan global untuk rempah-rempah serta hasil pertanian Indonesia. Kami menghubungkan pemasok tepercaya dengan kebutuhan pasar melalui komunikasi yang jelas dan kemitraan jangka panjang.': 'An import-export, sourcing, and global trading partner for Indonesian spices and agricultural products. We connect trusted suppliers with market needs through clear communication and long-term partnerships.',
    'Tentang Solnovis': 'About Solnovis',
    'PT Solnovis Main Global adalah perusahaan sourcing dan trading yang berbasis di Indonesia. Kami melayani kebutuhan komoditas dengan mengutamakan kualitas, sumber pasok tepercaya, dan komunikasi yang transparan.': 'PT Solnovis Main Global is an Indonesia-based sourcing and trading company. We serve commodity requirements with a focus on quality, reliable supply sources, and transparent communication.',
    'Dengan fokus pada ekspor-impor rempah-rempah dan produk pertanian, kami menjembatani pemasok lokal dan pembeli di pasar domestik maupun internasional.': 'Focused on the import and export of spices and agricultural products, we bridge local suppliers and buyers in domestic and international markets.',
    'Kenali Solnovis': 'Get to know Solnovis',
    'Dari rempah pilihan hingga hasil pertanian.': 'From selected spices to agricultural products.',
    'Kami membantu mencocokkan kebutuhan pembeli dengan spesifikasi produk dan ketersediaan pemasok. Hubungi kami untuk membahas asal, mutu, kemasan, dan volume yang Anda perlukan.': 'We help match buyer needs with product specifications and supplier availability. Contact us to discuss origin, quality, packaging, and the volume you need.',
    'Rempah Nusantara': 'Indonesian Spices',
    'Kayu manis, lada, cengkeh, pala, kapulaga, jahe, kunyit, dan vanila sesuai kebutuhan pasar.': 'Cinnamon, pepper, cloves, nutmeg, cardamom, ginger, turmeric, and vanilla to meet market needs.',
    'Biji-bijian & Pangan': 'Grains & Food Products',
    'Pilihan biji-bijian dan komoditas pangan dari jaringan pemasok pertanian kami.': 'A selection of grains and food commodities from our agricultural supplier network.',
    'Buah, Sayur & Umbi': 'Fruit, Vegetables & Tubers',
    'Produk hortikultura dan umbi-umbian dengan spesifikasi, musim, dan ketersediaan yang dikonfirmasi saat permintaan.': 'Horticultural products and tubers with specifications, seasonality, and availability confirmed upon inquiry.',
    'Kebutuhan Anda, spesifikasi yang tepat.': 'Your needs, the right specifications.',
    'Produk, volume, kemasan, dan jadwal pasok dibicarakan bersama sebelum penawaran.': 'Product, volume, packaging, and supply schedule are discussed before an offer is made.',
    'Lihat Katalog': 'View the Catalog',
    'Perdagangan yang dibangun di atas kepercayaan.': 'Trade built on trust.',
    'Kami berkomitmen pada kerja sama yang bertanggung jawab serta proses pengadaan yang memperhatikan kualitas dan keberlanjutan.': 'We are committed to responsible collaboration and sourcing processes that consider quality and sustainability.',
    'Terhubung dengan sumber': 'Connected to the source',
    'Membangun relasi dengan pemasok dan mitra yang memahami produk serta asal komoditasnya.': 'Building relationships with suppliers and partners who understand the products and their origins.',
    'Jelas sejak awal': 'Clarity from the start',
    'Menyepakati spesifikasi, kebutuhan dokumen, pengemasan, dan jadwal melalui komunikasi terbuka.': 'Agreeing on specifications, documentation, packaging, and schedules through open communication.',
    'Berpikir jangka panjang': 'Built for the long term',
    'Mengutamakan hubungan dagang yang saling menguntungkan dan praktik bisnis yang bertanggung jawab.': 'Prioritizing mutually beneficial trade relationships and responsible business practices.',
    'Dari Permintaan ke Pengiriman': 'From Inquiry to Delivery',
    'Alur kerja yang terbuka dan terarah.': 'A transparent, well-directed workflow.',
    'Setiap transaksi disesuaikan dengan komoditas, spesifikasi, dan persyaratan pasar tujuan.': 'Each transaction is tailored to the commodity, specifications, and destination-market requirements.',
    'Diskusi kebutuhan': 'Discuss requirements',
    'Tentukan produk, standar mutu, volume, kemasan, dan negara tujuan.': 'Define the product, quality standards, volume, packaging, and destination country.',
    'Sourcing & penawaran': 'Sourcing & quotation',
    'Konfirmasi ketersediaan dengan pemasok dan susun penawaran sesuai kebutuhan.': 'Confirm availability with suppliers and prepare a tailored offer.',
    'Persiapan pesanan': 'Order preparation',
    'Selaraskan pemeriksaan produk, pengemasan, dan dokumen yang diperlukan.': 'Coordinate product inspection, packaging, and required documentation.',
    'Koordinasi pengiriman': 'Shipment coordination',
    'Rencanakan serah terima dan logistik berdasarkan kesepakatan transaksi.': 'Plan handover and logistics according to the transaction agreement.',
    'Pelajari tahapan perdagangan Solnovis': 'Learn about Solnovis’s trading process',
    'Wawasan pertanian dan hasil bumi Indonesia.': 'Insights on Indonesian agriculture and natural produce.',
    'Rempah': 'Spices',
    'Hasil Pertanian': 'Agriculture',
    'Mutu Produk': 'Product Quality',
    'Rempah Nusantara: dari kebun ke pasar global': 'Indonesian Spices: From Farm to Global Markets',
    'Menjembatani karakter produk, spesifikasi pembeli, dan kesiapan pasok.': 'Bridging product characteristics, buyer specifications, and supply readiness.',
    'Baca artikel': 'Read article',
    'Kopi dan kakao Indonesia': 'Indonesian Coffee and Cocoa',
    'Bagaimana penanganan pascapanen membentuk mutu dan nilai komoditas.': 'How post-harvest handling shapes commodity quality and value.',
    'Menjaga mutu dari panen hingga pengiriman': 'Maintaining Quality from Harvest to Shipment',
    'Perencanaan penanganan yang sesuai membantu menjaga konsistensi produk.': 'Appropriate handling plans help maintain product consistency.',
    'Lihat enam artikel pertanian dan hasil bumi': 'Read all six agriculture and natural produce articles',
    'Mulai percakapan tentang kebutuhan komoditas Anda.': 'Start a conversation about your commodity requirements.',
    'Sampaikan produk yang dicari, spesifikasi, estimasi volume, serta pasar tujuan. Tim kami akan menghubungi Anda untuk membahas langkah berikutnya.': 'Tell us what product you are looking for, its specifications, estimated volume, and destination market. Our team will contact you to discuss the next steps.',
    'Fokus Produk': 'Product Focus',
    'Proses Perdagangan': 'Trading Process',
    'Lihat Katalog': 'View the Catalog',
    'Katalog Komoditas': 'Commodity Catalog',
    'Jelajahi rempah dan hasil pertanian. Ketersediaan, spesifikasi, dan volume dikonfirmasi untuk setiap permintaan.': 'Explore spices and agricultural products. Availability, specifications, and volumes are confirmed for each inquiry.',
    'Vanili Grade A+ dari Papua, Indonesia. Panjang biji 18–22 cm, kadar air 25–35%, dan vanilin 1.8–2.8%. Spesifikasi lot dikonfirmasi bersama COA/ROA.': 'Grade A+ vanilla from Papua, Indonesia. Bean length: 18–22 cm; moisture: 25–35%; vanillin: 1.8–2.8%. Lot specifications are confirmed with the COA/ROA.',
    'Rempah untuk kebutuhan perdagangan dan pengolahan pangan. Jenis, ukuran, kemasan, serta ketersediaan dikonfirmasi untuk setiap permintaan.': 'Spices for trade and food processing. Type, size, packaging, and availability are confirmed for each inquiry.',
    'Lada hitam maupun putih untuk kebutuhan pangan. Mutu, kadar air, kebersihan, dan kemasan ditetapkan sesuai spesifikasi pembeli.': 'Black or white pepper for food applications. Quality, moisture, cleanliness, and packaging are defined according to buyer specifications.',
    'Rempah utuh untuk pasar dan pengolahan. Ketersediaan dan persyaratan produk dikonfirmasi sebelum penawaran.': 'Whole spices for markets and processing. Product availability and requirements are confirmed before an offer is made.',
    'Komoditas rimpang untuk penggunaan pangan dan perdagangan. Bentuk produk, penanganan, serta pasokan dibahas sesuai tujuan.': 'Rhizome commodities for food use and trade. Product form, handling, and supply are discussed according to the intended use.',
    'Kapulaga untuk kebutuhan rempah dan olahan. Detail mutu, bentuk, volume, dan kemasan dapat disesuaikan.': 'Cardamom for spice and processing needs. Quality, form, volume, and packaging details can be tailored.',
    'Pilihan biji-bijian dan komoditas pangan untuk kebutuhan pangan dan perdagangan. Varietas dan kriteria mutu dikonfirmasi per permintaan.': 'A selection of grains and food commodities for food use and trade. Varieties and quality criteria are confirmed for each inquiry.',
    'Hasil hortikultura sesuai musim, penanganan pascapanen, dan tujuan pasar yang dibicarakan bersama.': 'Horticultural products based on season, post-harvest handling, and the agreed destination market.',
    'Komoditas umbi untuk kebutuhan pembeli dan pengolahan. Bentuk, volume, mutu, dan kemasan dibahas sebelum transaksi.': 'Tubers for buyer and processing needs. Form, volume, quality, and packaging are discussed before a transaction.',
    'Panjang biji': 'Bean length',
    'Kadar air': 'Moisture',
    'Kandungan vanilin': 'Vanillin content',
    'Nama Produk': 'Product Name',
    'Gambar Produk': 'Product Image',
    'Bentuk produk': 'Product form',
    'Lihat spesifikasi': 'View specifications',
    'Tanyakan komoditas': 'Ask about this commodity',
    'Grade A+': 'Grade A+',
    'Luxury': 'Luxury',
    'Indonesian Origin': 'Indonesian Origin',
    'A rich profile for premium applications.': 'A rich profile for premium applications.',
    'Benih vanili yang dipilih ini memiliki tekstur lembut dan aroma manis, creamy, dengan lapisan karamel dan floral. Panduan proses berikut mengacu pada katalog produk dan perlu dikonfirmasi per batch.': 'These carefully selected vanilla beans have a soft texture and a sweet, creamy aroma with caramel and floral notes. The process details below are based on the product catalogue and should be confirmed for each batch.',
    'Harvest maturity': 'Harvest maturity',
    'Fully ripe harvest': 'Fully ripe harvest',
    'Curing': 'Curing',
    'Traditional hot-water scalding followed by sun curing': 'Traditional hot-water scalding followed by sun curing',
    'Conditioning': 'Conditioning',
    'Three-month curing and conditioning process': 'Three-month curing and conditioning process',
    'Packaging & availability': 'Packaging & availability',
    'Prepared for wholesale and export discussions.': 'Prepared for wholesale and export discussions.',
    'Premium food-grade vacuum-sealed packaging': 'Premium food-grade vacuum-sealed packaging',
    'Custom pack sizes from 0.5–2 kg': 'Custom pack sizes from 0.5–2 kg',
    'Up to 24-month shelf life under cool, dry, dark storage': 'Up to 24-month shelf life under cool, dry, dark storage',
    'Capacity up to 3,000 kg per batch': 'Capacity up to 3,000 kg per batch',
    'Availability, batch specifications, powder/extract formats, and export terms require confirmation. Batch COA/ROA and destination compliance documents should be reconfirmed before an offer or shipment.': 'Availability, batch specifications, powder/extract formats, and export terms require confirmation. Batch COA/ROA and destination compliance documents should be reconfirmed before an offer or shipment.',
    'Request Vanilla Quote': 'Request a Vanilla Quote',
    'Komoditas pangan Indonesia mencakup beragam hasil pertanian, dari biji-bijian hingga buah, sayur, dan umbi. Masing-masing memiliki karakteristik pasokan dan penanganan tersendiri. Bagi pembeli, memahami bentuk produk, penggunaan akhir, dan kondisi yang diinginkan menjadi langkah awal untuk menentukan spesifikasi.': 'Indonesian food commodities include a wide range of agricultural products, from grains to fruit, vegetables, and tubers. Each has distinct supply and handling characteristics. Understanding product form, end use, and desired condition is the first step in defining specifications.',
    'Kekayaan rempah memerlukan pemahaman produk': 'Understanding Indonesia’s spice diversity',
    'Rempah Indonesia hadir dalam beragam jenis, bentuk, dan cara pengolahan. Kayu manis, lada, cengkeh, pala, kapulaga, jahe, kunyit, dan vanila masing-masing memiliki karakter, penanganan, serta kebutuhan pembeli yang tidak selalu sama. Karena itu, permintaan sebaiknya menyebutkan komoditas dan bentuk yang dicari secara spesifik.': 'Indonesian spices come in many varieties, forms, and processing methods. Cinnamon, pepper, cloves, nutmeg, cardamom, ginger, turmeric, and vanilla each have distinct characteristics, handling needs, and buyer requirements. Inquiries should therefore specify the commodity and desired form.',
    'Pembeli dapat menjelaskan apakah kebutuhan berupa produk utuh, pecahan, bubuk, segar, atau kering; ukuran dan penampilan yang diharapkan; tujuan penggunaan; serta preferensi asal bila ada. Rincian ini menjadi titik awal untuk meninjau kemungkinan sumber pasok.': 'Buyers can specify whether they need whole, broken, powdered, fresh, or dried products; the desired size and appearance; intended use; and any origin preferences. These details provide a starting point for exploring potential supply sources.',
    'Spesifikasi membantu mempertemukan kebutuhan': 'Specifications help align requirements',
    'Parameter mutu perlu disesuaikan dengan komoditas. Kebersihan, aroma, warna, ukuran, kondisi fisik, kadar air jika relevan, dan kemasan dapat menjadi bagian dari spesifikasi. Tentukan juga cara pemeriksaan, kebutuhan sampel, volume, jadwal, dan rentang penerimaan agar pembeli dan pemasok memiliki acuan yang sama.': 'Quality parameters should be tailored to the commodity. Cleanliness, aroma, color, size, physical condition, moisture content where relevant, and packaging may form part of the specification. Buyers and suppliers should also agree on inspection methods, samples, volume, schedule, and acceptance ranges.',
    'Tidak ada satu spesifikasi yang otomatis berlaku untuk semua produk atau pasar. Persyaratan kualitas, keamanan pangan, pelabelan, dan dokumen harus dikonfirmasi untuk jenis komoditas serta negara tujuan.': 'No single specification automatically applies to every product or market. Quality, food safety, labeling, and documentation requirements must be confirmed for the commodity and destination country.',
    'Dari kebun menuju perdagangan yang bertanggung jawab': 'From farm to responsible trade',
    'Rantai pasok melibatkan banyak pihak, dari pemasok dan pengolah hingga pembeli dan mitra logistik. Konfirmasi asal yang dapat ditelusuri sesuai kesepakatan, kesiapan produk, kapasitas, serta jadwal membantu membangun ekspektasi yang realistis sebelum transaksi.': 'The supply chain involves many parties, from suppliers and processors to buyers and logistics partners. Confirming traceable origin as agreed, product readiness, capacity, and schedule helps set realistic expectations before a transaction.',
    'PT Solnovis Main Global menghubungkan kebutuhan pasar dengan kemungkinan sourcing komoditas Indonesia melalui komunikasi yang terbuka. Ketersediaan dan detail produk diperiksa per permintaan sebelum penawaran disusun. Pendekatan ini membantu perdagangan berjalan berdasarkan informasi yang disepakati, bukan asumsi.': 'PT Solnovis Main Global connects market needs with potential Indonesian commodity sources through open communication. Availability and product details are checked for each inquiry before an offer is prepared. This approach supports trade based on agreed information rather than assumptions.',
    'Hasil perkebunan membawa cerita asal dan proses': 'Plantation products reflect origin and process',
    'Kopi dan kakao merupakan komoditas perkebunan yang karakternya dipengaruhi oleh banyak faktor: varietas, lingkungan tumbuh, tingkat kematangan saat dipanen, serta cara hasil panen ditangani. Bagi pembeli, informasi tentang bentuk produk dan prosesnya membantu menilai kesesuaian dengan kebutuhan pengolahan atau pasar.': 'Coffee and cocoa are plantation commodities shaped by many factors: variety, growing environment, harvest maturity, and post-harvest handling. Information about product form and processing helps buyers assess suitability for their processing needs or market.',
    'Dalam kopi, proses pascapanen seperti pengolahan basah atau kering dapat menghasilkan karakter yang berbeda. Pada kakao, fermentasi dan pengeringan yang dilakukan dengan tepat berperan dalam membentuk mutu bahan. Praktik dan parameter yang digunakan perlu dijelaskan sesuai sumber, bukan diasumsikan sama di semua wilayah.': 'For coffee, post-harvest methods such as wet or dry processing can produce different characteristics. For cocoa, proper fermentation and drying help shape bean quality. Practices and parameters should be described for each source rather than assumed to be uniform across regions.',
    'Konsistensi dimulai dari spesifikasi': 'Consistency starts with specifications',
    'Permintaan yang baik menjabarkan bentuk produk—misalnya green bean atau biji kakao kering—serta mutu yang diharapkan, pilihan sortasi, kadar air jika menjadi syarat, kemasan, volume, dan jadwal. Pembeli juga dapat menyampaikan apakah lot perlu dipisahkan berdasarkan asal atau metode pascapanen.': 'A well-defined inquiry describes the product form—such as green coffee beans or dried cocoa beans—along with expected quality, grading preferences, moisture requirements where applicable, packaging, volume, and schedule. Buyers can also specify whether lots should be separated by origin or post-harvest method.',
    'Sampel dan catatan lot dapat membantu percakapan tentang profil produk dan konsistensi. Metode pengujian, nilai ambang, serta kelengkapan dokumen tetap perlu disepakati bersama dengan memperhatikan kebutuhan pembeli dan aturan pasar tujuan.': 'Samples and lot records can support discussions about product profile and consistency. Testing methods, thresholds, and documentation should be agreed upon according to buyer needs and destination-market rules.',
    'Membangun nilai melalui kemitraan': 'Building value through partnership',
    'Hubungan yang baik antara petani, pengolah, pemasok, dan pembeli membutuhkan komunikasi tentang waktu panen, proses, penyimpanan, dan perubahan kondisi produk. Pemahaman tersebut membantu pihak-pihak terkait membuat keputusan sourcing yang lebih terarah.': 'Strong relationships among growers, processors, suppliers, and buyers depend on communication about harvest timing, processing, storage, and changes in product condition. This understanding helps stakeholders make more informed sourcing decisions.',
    'Solnovis dapat membahas kebutuhan kopi dan kakao berdasarkan permintaan serta konfirmasi jaringan pemasok. Artikel ini bukan jaminan stok atau spesifikasi tertentu; setiap kemungkinan pasok, mutu, dan jadwal perlu diverifikasi sebelum penawaran.': 'Solnovis can discuss coffee and cocoa requirements based on inquiries and supplier-network confirmation. This article does not guarantee inventory or specific specifications; potential supply, quality, and schedules must be verified before an offer is made.',
    'Mutu tidak berhenti saat panen': 'Quality does not stop at harvest',
    'Kualitas hasil pertanian dapat berubah selama pemilahan, pengeringan, penyimpanan, pengemasan, dan pengiriman. Penanganan yang sesuai membantu menjaga kondisi produk, sementara perlakuan yang keliru berisiko menyebabkan kerusakan, penurunan mutu, atau ketidaksesuaian terhadap spesifikasi pembeli.': 'Agricultural product quality can change during sorting, drying, storage, packaging, and shipping. Appropriate handling helps preserve product condition, while improper treatment can lead to damage, quality loss, or failure to meet buyer specifications.',
    'Langkah pertama adalah memahami karakter komoditas. Hasil segar, biji-bijian, umbi, dan rempah kering memiliki kebutuhan yang berbeda. Tingkat kematangan, kebersihan, ukuran, kadar air bila relevan, serta cara penyimpanan perlu ditentukan berdasarkan produk dan tujuan penggunaannya.': 'The first step is to understand the commodity. Fresh produce, grains, tubers, and dried spices have different requirements. Maturity, cleanliness, size, moisture content where relevant, and storage methods should be determined according to the product and its intended use.',
    'Rencanakan tahapan dan pemeriksaan': 'Plan handling and inspection steps',
    'Pihak-pihak yang terlibat sebaiknya menyepakati kapan produk dipilah, bagaimana kondisi dicatat, jenis kemasan yang dipakai, dan siapa yang melakukan pemeriksaan. Untuk produk tertentu, sampel atau dokumentasi lot dapat membantu memastikan bahwa barang yang disiapkan sesuai dengan acuan.': 'The parties involved should agree when products will be sorted, how condition will be recorded, what packaging will be used, and who will conduct inspections. For some products, samples or lot documentation can help verify that prepared goods meet the agreed reference.',
    'Waktu antara panen dan pengiriman, kondisi penyimpanan, sirkulasi udara, perlindungan dari kelembapan, serta cara penanganan selama transit perlu ditinjau menurut karakter barang. Tidak ada perlakuan atau kondisi penyimpanan universal yang tepat untuk semua hasil pertanian.': 'The time between harvest and shipment, storage conditions, airflow, moisture protection, and transit handling should be reviewed according to the product. No single treatment or storage condition suits all agricultural products.',
    'Koordinasi menjaga ekspektasi': 'Coordination keeps expectations aligned',
    'Perubahan volume, jadwal, kemasan, atau spesifikasi sebaiknya segera dikomunikasikan kepada pembeli dan pemasok. Catatan yang konsisten mendukung ketertelusuran dan mempermudah pembahasan jika ada perbedaan saat pemeriksaan.': 'Changes to volume, schedule, packaging, or specifications should be communicated promptly to buyers and suppliers. Consistent records support traceability and make it easier to address any discrepancies during inspection.',
    'Dalam proses sourcing Solnovis, detail mutu dan penanganan dikonfirmasi bersama berdasarkan produk serta permintaan pasar. Persyaratan akhir, pemeriksaan, dan pembagian tanggung jawab ditetapkan sebelum transaksi berjalan.': 'In Solnovis’s sourcing process, quality and handling details are confirmed together based on the product and market requirements. Final requirements, inspection, and responsibilities are agreed before the transaction proceeds.',
    'Tiga komoditas, kebutuhan yang berbeda': 'Three commodities, different requirements',
    'Pala, cengkeh, dan lada dikenal luas dalam perdagangan rempah, tetapi nama komoditas saja belum cukup untuk menentukan kecocokan produk. Pembeli perlu menjelaskan apakah yang dicari berupa biji, fuli, bunga cengkeh, lada hitam atau putih, atau bentuk lain yang sesuai penggunaan.': 'Nutmeg, cloves, and pepper are widely traded spices, but the commodity name alone is not enough to determine product suitability. Buyers should specify whether they need nutmeg seed or mace, clove buds, black or white pepper, or another form suited to their use.',
    'Ukuran, kondisi fisik, warna, aroma, kebersihan, dan cara pengolahan dapat menjadi bagian dari pembicaraan mutu. Atribut yang dianggap penting juga bergantung pada penggunaan akhir—mulai dari industri pangan hingga pengolahan bumbu—serta kebutuhan pembeli.': 'Size, physical condition, color, aroma, cleanliness, and processing method may all form part of quality discussions. Relevant attributes depend on the end use—from food manufacturing to seasoning production—and buyer requirements.',
    'Asal dan musim pasok perlu dikonfirmasi': 'Confirm origin and supply season',
    'Karakter pasok dapat berubah menurut lokasi, waktu panen, metode pengeringan, dan penanganan setelah panen. Karena itu, asal yang diminta, ketersediaan, volume, dan jadwal harus diverifikasi untuk transaksi tertentu. Informasi asal yang dibutuhkan pembeli dapat dibicarakan sejak tahap permintaan.': 'Supply characteristics can vary by location, harvest timing, drying method, and post-harvest handling. Requested origin, availability, volume, and schedule should therefore be verified for each transaction. Buyers can raise origin requirements at the inquiry stage.',
    'Jika diperlukan, pembeli dan pemasok dapat menyepakati penggunaan sampel, lembar spesifikasi, foto, atau pemeriksaan produk sebagai acuan. Parameter seperti kadar air atau kebersihan perlu dijabarkan sesuai metode pengujian dan persyaratan yang disetujui bersama.': 'If needed, buyers and suppliers can agree to use samples, specification sheets, photos, or product inspections as references. Parameters such as moisture or cleanliness should be defined using agreed testing methods and requirements.',
    'Menyiapkan perdagangan yang tepat': 'Preparing for a suitable transaction',
    'Kemasan, penandaan, dokumen, serta pengaturan logistik bisa berbeda berdasarkan bentuk produk dan negara tujuan. Importir dan eksportir perlu memastikan persyaratan yang berlaku sebelum produk disiapkan atau dikirim.': 'Packaging, labeling, documents, and logistics arrangements may vary by product form and destination country. Importers and exporters should confirm applicable requirements before products are prepared or shipped.',
    'Solnovis membantu memulai percakapan sourcing dengan menyelaraskan kebutuhan pembeli dan kemungkinan pasok. Konfirmasi komoditas dan detail transaksi selalu dilakukan sebelum penawaran, agar keputusan perdagangan bertumpu pada informasi yang relevan.': 'Solnovis helps start sourcing discussions by aligning buyer needs with potential supply. Commodity and transaction details are always confirmed before an offer is made so trade decisions are based on relevant information.',
    'Ragam hasil bumi, ragam kebutuhan': 'A range of produce, a range of needs',
    'Untuk hasil segar, ukuran, kematangan, kebersihan, kondisi fisik, dan waktu dari panen ke penerimaan dapat menjadi pertimbangan penting. Pada biji-bijian atau produk kering, pembicaraan dapat mencakup varietas, kondisi, tingkat kebersihan, pengeringan, sortasi, dan kemasan sesuai kebutuhan.': 'For fresh produce, size, maturity, cleanliness, physical condition, and time from harvest to receipt may be important. For grains or dried products, discussions may cover variety, condition, cleanliness, drying, grading, and packaging.',
    'Musim dan ketersediaan membentuk rencana pasok': 'Seasonality and availability shape supply plans',
    'Waktu panen, cuaca, lokasi, dan kesiapan pengolahan dapat memengaruhi volume serta jadwal. Oleh sebab itu, perencanaan permintaan sebaiknya memberi ruang untuk konfirmasi aktual, terutama bila pembeli membutuhkan pasokan berulang atau jadwal tertentu.': 'Harvest timing, weather, location, and processing readiness can affect volume and schedules. Inquiries should allow time for confirmation, especially when buyers need recurring supply or specific delivery dates.',
    'Spesifikasi juga harus realistis terhadap karakter produk dan kemampuan sumber pasok. Sampel, foto, atau contoh standar dapat membantu menyamakan pemahaman, tetapi pemeriksaan yang dipakai sebagai dasar penerimaan harus disepakati terlebih dahulu.': 'Specifications should also reflect product characteristics and supplier capacity. Samples, photos, or reference standards can help align expectations, but inspection criteria for acceptance must be agreed in advance.',
    'Mengubah potensi menjadi kemitraan': 'Turning potential into partnership',
    'Nilai perdagangan tumbuh saat pemasok memahami kebutuhan pasar dan pembeli memperoleh informasi produk yang dapat diperiksa. Komunikasi yang rapi tentang volume, harga, kemasan, jadwal, tanggung jawab, dan dokumen membantu mengurangi ketidakjelasan selama proses.': 'Trade value grows when suppliers understand market needs and buyers receive verifiable product information. Clear communication about volume, price, packaging, schedule, responsibilities, and documents helps reduce uncertainty.',
    'Solnovis membuka pembahasan sourcing komoditas pangan dan hasil bumi berdasarkan kebutuhan pembeli. Produk, daerah sumber, ketersediaan, dan persyaratan pasar akan dikonfirmasi secara spesifik; artikel ini bukan daftar stok atau jaminan pasokan.': 'Solnovis discusses sourcing food commodities and natural produce based on buyer requirements. Products, sourcing regions, availability, and market requirements are confirmed individually; this article is not an inventory list or supply guarantee.',
    'Mulai dari produk dan spesifikasi': 'Start with the product and specifications',
    'Sebelum membahas pengiriman, pastikan nama komoditas, bentuk, mutu yang diharapkan, volume, kemasan, dan tujuan penggunaan sudah dipahami bersama. Spesifikasi tertulis membantu pembeli, pemasok, dan mitra perdagangan bekerja dengan acuan yang sama.': 'Before discussing shipment, make sure all parties understand the commodity name, form, expected quality, volume, packaging, and intended use. Written specifications give buyers, suppliers, and trade partners a shared reference.',
    'Informasi asal, musim pasok, ketersediaan, sampel, serta metode pemeriksaan dapat dibicarakan sejak awal. Semua hal tersebut perlu dikonfirmasi untuk komoditas dan pesanan tertentu; jangan mengasumsikan kapasitas atau jadwal tanpa pemeriksaan.': 'Origin, supply season, availability, samples, and inspection methods can be discussed early. These details must be confirmed for each commodity and order; do not assume capacity or schedule without verification.',
    'Kenali persyaratan pasar tujuan': 'Understand destination-market requirements',
    'Ketentuan impor, karantina, keamanan pangan, standar pelabelan, dan dokumen dapat berbeda antarnegara serta antarproduk. Eksportir dan importir perlu memeriksa aturan terbaru melalui otoritas terkait atau penasihat yang kompeten sebelum menyepakati jadwal pengiriman.': 'Import, quarantine, food safety, labeling, and documentation requirements can differ by country and product. Exporters and importers should check current rules with relevant authorities or qualified advisers before agreeing on a shipment schedule.',
    'Dokumen komersial dan teknis yang diperlukan, detail kemasan, serta penandaan harus diselaraskan dengan pihak yang bertanggung jawab. Persyaratan sertifikasi atau pengujian tertentu tidak otomatis tersedia untuk setiap produk.': 'Required commercial and technical documents, packaging details, and markings should be coordinated with the responsible parties. Specific certifications or tests are not automatically available for every product.',
    'Sepakati logistik dan pembagian tanggung jawab': 'Agree on logistics and responsibilities',
    'Rencana perdagangan perlu menjelaskan jumlah, waktu serah terima, pihak yang mengatur transportasi, penanganan selama perjalanan, ketentuan pembayaran, dan cara penyelesaian jika terdapat ketidaksesuaian. Pengaturan tersebut sebaiknya dicatat dan disetujui oleh pihak terkait.': 'A trade plan should specify quantity, handover timing, who arranges transport, handling during transit, payment terms, and how discrepancies will be resolved. These arrangements should be documented and approved by the parties involved.',
    'PT Solnovis Main Global membantu menjajaki sourcing dan mengoordinasikan pembahasan kebutuhan komoditas Indonesia. Ruang lingkup, ketersediaan, persyaratan, dan tanggung jawab dalam setiap transaksi dikonfirmasi secara langsung sebelum penawaran atau pelaksanaan.': 'PT Solnovis Main Global helps explore sourcing options and coordinate discussions about Indonesian commodity requirements. Scope, availability, requirements, and responsibilities are confirmed directly for each transaction before an offer or execution.',
    'Mulai dari produk dan spesifikasi': 'Start with the product and specifications',
    'Mulai dari kebun menuju perdagangan yang bertanggung jawab': 'From farm to responsible trade',
    'Catatan tentang hasil bumi dan perdagangan.': 'Insights on natural produce and trade.',
    'Enam artikel tentang komoditas pertanian Indonesia, penanganan mutu, potensi rempah dan perkebunan, serta persiapan perdagangan lintas negara.': 'Six articles on Indonesian agricultural commodities, quality handling, spice and plantation potential, and cross-border trade preparation.',
    'Mengenali karakter rempah, spesifikasi pembeli, dan pentingnya kesiapan pasok untuk menghubungkan hasil bumi Indonesia dengan pasar.': 'Learn about spice characteristics, buyer specifications, and supply readiness to connect Indonesian produce with global markets.',
    'Memahami bagaimana pemetikan, pengolahan pascapanen, pemilahan, dan penyimpanan membentuk mutu kopi dan kakao.': 'Understand how picking, post-harvest processing, sorting, and storage shape coffee and cocoa quality.',
    'Rangkaian penanganan pascapanen yang direncanakan dengan baik membantu menjaga kondisi dan konsistensi komoditas.': 'Well-planned post-harvest handling helps preserve commodity condition and consistency.',
    'Setiap rempah memiliki bentuk, aroma, cara penanganan, dan spesifikasi pasar yang perlu dibahas secara tersendiri.': 'Each spice has distinct forms, aromas, handling needs, and market specifications that should be discussed individually.',
    'Menyelaraskan hasil pertanian, musim pasok, karakter produk, dan kebutuhan pembeli menjadi dasar pengadaan yang terarah.': 'Aligning agricultural produce, supply seasons, product characteristics, and buyer needs is the foundation of focused sourcing.',
    'Panduan awal untuk menyelaraskan kebutuhan produk, pasar tujuan, dokumen, pengemasan, dan koordinasi sebelum perdagangan lintas negara.': 'An introductory guide to aligning product needs, destination markets, documentation, packaging, and coordination before cross-border trade.',
    'Baca artikel': 'Read article',
    'Komoditas Indonesia': 'Indonesian Commodities',
    'Mutu dan Sourcing': 'Quality & Sourcing',
    'Perdagangan Global': 'Global Trade',
    'Kembali ke Blog': 'Back to Blog',
    'Bagikan artikel ini': 'Share this article',
    'Salin link': 'Copy link',
    'Tersalin!': 'Copied!',
    'menit baca': 'min read',
    'Artikel lainnya': 'Related articles',
    'Mulai dari produk dan spesifikasi': 'Start with the product and specifications',
    'Rempah': 'Spices',
    'Hasil Pertanian': 'Agriculture',
    'Mutu Produk': 'Product Quality',
    'Sourcing': 'Sourcing',
    'Ekspor': 'Export',
    'Spesifikasi': 'Specifications',
    'Mutu': 'Quality',
    'Pasar': 'Market',
    'Produk': 'Product',
    'Tim SOLNOVIS': 'SOLNOVIS Team',
    'Nomor Induk Berusaha': 'Business Identification Number',
    'Alamat terdaftar': 'Registered address',
    'Founder · WhatsApp': 'Founder · WhatsApp',
    'Co-Founder · WhatsApp': 'Co-Founder · WhatsApp',
    'PT Solnovis Main Global, beranda': 'PT Solnovis Main Global, home',
    'Navigasi utama': 'Main navigation',
    'Menu': 'Menu',
    'Buka menu': 'Open menu',
    'Tutup menu': 'Close menu',
    'PT Solnovis Main Global | From Indonesia to the World': 'PT Solnovis Main Global | From Indonesia to the World',
    'Tentang Solnovis | PT Solnovis Main Global': 'About Solnovis | PT Solnovis Main Global',
    'Proses Perdagangan | PT Solnovis Main Global': 'Trading Process | PT Solnovis Main Global',
    'Kontak | PT Solnovis Main Global': 'Contact | PT Solnovis Main Global',
    'Blog Pertanian Indonesia | PT Solnovis Main Global': 'Indonesian Agriculture Blog | PT Solnovis Main Global',
    'Katalog Komoditas | PT Solnovis Main Global': 'Commodity Catalog | PT Solnovis Main Global',
    'Rempah Nusantara: dari kebun ke pasar global | Solnovis': 'Indonesian Spices: From Farm to Global Markets | Solnovis',
    'Kopi dan kakao Indonesia: nilai dimulai dari penanganan | Solnovis': 'Indonesian Coffee and Cocoa: Value Starts with Handling | Solnovis',
    'Menjaga mutu hasil pertanian dari panen hingga pengiriman | Solnovis': 'Maintaining Agricultural Quality from Harvest to Shipment | Solnovis',
    'Pala, cengkeh, dan lada: mengenali karakter rempah Indonesia | Solnovis': 'Nutmeg, Cloves, and Pepper: Exploring Indonesian Spices | Solnovis',
    'Potensi komoditas pangan dan umbi Indonesia | Solnovis': 'The Potential of Indonesian Food Crops and Tubers | Solnovis',
    'Ekspor hasil pertanian Indonesia: persiapan dari spesifikasi ke pasar | Solnovis': 'Exporting Indonesian Agricultural Products: From Specifications to Market | Solnovis',
    'Jelajahi Komoditas': 'Explore Commodities',
    'Diskusikan Kebutuhan': 'Discuss Your Needs',
    'Menghubungkan hasil bumi dengan peluang global.': 'Connecting natural produce with global opportunities.',
    'PT Solnovis Main Global adalah perusahaan sourcing dan trading yang berbasis di Indonesia. Kami melayani kebutuhan komoditas dengan mengutamakan kualitas, sumber pasok tepercaya, dan komunikasi yang transparan.': 'PT Solnovis Main Global is an Indonesia-based sourcing and trading company. We serve commodity requirements with a focus on quality, reliable supply sources, and transparent communication.',
    'Dengan fokus pada ekspor-impor rempah-rempah dan produk pertanian, kami menjembatani pemasok lokal dan pembeli di pasar domestik maupun internasional.': 'Focused on importing and exporting spices and agricultural products, we bridge local suppliers and buyers in domestic and international markets.',
    'Dari rempah pilihan hingga hasil pertanian.': 'From selected spices to agricultural products.',
    'Kami membantu mencocokkan kebutuhan pembeli dengan spesifikasi produk dan ketersediaan pemasok. Hubungi kami untuk membahas asal, mutu, kemasan, dan volume yang Anda perlukan.': 'We help match buyer needs with product specifications and supplier availability. Contact us to discuss origin, quality, packaging, and the volume you need.',
    'Kayu manis, lada, cengkeh, pala, kapulaga, jahe, kunyit, dan vanila sesuai kebutuhan pasar.': 'Cinnamon, pepper, cloves, nutmeg, cardamom, ginger, turmeric, and vanilla to meet market needs.',
    'Pilihan biji-bijian dan komoditas pangan dari jaringan pemasok pertanian kami.': 'A selection of grains and food commodities from our agricultural supplier network.',
    'Produk hortikultura dan umbi-umbian dengan spesifikasi, musim, dan ketersediaan yang dikonfirmasi saat permintaan.': 'Horticultural products and tubers with specifications, seasonality, and availability confirmed upon inquiry.',
    'Kebutuhan Anda, spesifikasi yang tepat.': 'Your needs, the right specifications.',
    'Produk, volume, kemasan, dan jadwal pasok dibicarakan bersama sebelum penawaran.': 'Product, volume, packaging, and supply schedules are discussed before an offer is made.',
    'Lihat Katalog': 'View the Catalog',
    'Perdagangan yang dibangun di atas kepercayaan.': 'Trade built on trust.',
    'Kami berkomitmen pada kerja sama yang bertanggung jawab serta proses pengadaan yang memperhatikan kualitas dan keberlanjutan.': 'We are committed to responsible collaboration and sourcing processes that consider quality and sustainability.',
    'Membangun relasi dengan pemasok dan mitra yang memahami produk serta asal komoditasnya.': 'Building relationships with suppliers and partners who understand the products and their origins.',
    'Menyepakati spesifikasi, kebutuhan dokumen, pengemasan, dan jadwal melalui komunikasi terbuka.': 'Agreeing on specifications, documentation, packaging, and schedules through open communication.',
    'Mengutamakan hubungan dagang yang saling menguntungkan dan praktik bisnis yang bertanggung jawab.': 'Prioritizing mutually beneficial trade relationships and responsible business practices.',
    'LANGKAH 01': 'STEP 01',
    'LANGKAH 02': 'STEP 02',
    'LANGKAH 03': 'STEP 03',
    'LANGKAH 04': 'STEP 04',
    'Alur kerja yang terbuka dan terarah.': 'A transparent, well-directed workflow.',
    'Setiap transaksi disesuaikan dengan komoditas, spesifikasi, dan persyaratan pasar tujuan.': 'Each transaction is tailored to the commodity, specifications, and destination-market requirements.',
    'Konfirmasi ketersediaan dengan pemasok dan susun penawaran sesuai kebutuhan.': 'Confirm availability with suppliers and prepare a tailored offer.',
    'Selaraskan pemeriksaan produk, pengemasan, dan dokumen yang diperlukan.': 'Coordinate product inspection, packaging, and required documentation.',
    'Rencanakan serah terima dan logistik berdasarkan kesepakatan transaksi.': 'Plan handover and logistics according to the transaction agreement.',
    'Pelajari tahapan perdagangan Solnovis': 'Learn about Solnovis’s trading process',
    'Wawasan pertanian dan hasil bumi Indonesia.': 'Insights on Indonesian agriculture and natural produce.',
    'Bagaimana penanganan pascapanen membentuk mutu dan nilai komoditas.': 'How post-harvest handling shapes commodity quality and value.',
    'Perencanaan penanganan yang sesuai membantu menjaga konsistensi produk.': 'Appropriate handling plans help maintain product consistency.',
    'Lihat enam artikel pertanian dan hasil bumi': 'Read all six agriculture and natural produce articles',
    'Mulai percakapan tentang kebutuhan komoditas Anda.': 'Start a conversation about your commodity requirements.',
    'Sampaikan produk yang dicari, spesifikasi, estimasi volume, serta pasar tujuan. Tim kami akan menghubungi Anda untuk membahas langkah berikutnya.': 'Tell us what product you are looking for, its specifications, estimated volume, and destination market. Our team will contact you to discuss the next steps.',
    'Mitra ekspor-impor, sourcing, dan perdagangan global untuk rempah-rempah serta hasil pertanian Indonesia. Kami menghubungkan pemasok tepercaya dengan kebutuhan pasar melalui komunikasi yang jelas dan kemitraan jangka panjang.': 'An import-export, sourcing, and global trading partner for Indonesian spices and agricultural products. We connect trusted suppliers with market needs through clear communication and long-term partnerships.',
    'From Indonesia to the World. Mitra sourcing dan trading komoditas dari Indonesia.': 'From Indonesia to the World. An Indonesian commodity sourcing and trading partner.',
    'Proses Perdagangan': 'Trading Process',
    'Berangkat dari Indonesia, PT Solnovis Main Global memiliki visi menjadi salah satu mitra utama ekspor-impor rempah dan komoditas pertanian Indonesia—dengan sourcing terarah, komunikasi terbuka, spesifikasi yang jelas, dan perhatian pada kebutuhan setiap pasar.': 'Based in Indonesia, PT Solnovis Main Global aims to become a leading partner for the export and import of Indonesian spices and agricultural commodities—with focused sourcing, open communication, clear specifications, and attention to each market’s needs.',
    'Berangkat dari potensi hasil bumi Indonesia.': 'Rooted in the potential of Indonesia’s natural produce.',
    'Fokus pada proses yang dapat dipahami bersama.': 'Focused on processes everyone can understand.',
    'Perdagangan lintas negara memerlukan kejelasan kebutuhan dan koordinasi antara pembeli, pemasok, serta mitra logistik.': 'Cross-border trade requires clear requirements and coordination among buyers, suppliers, and logistics partners.',
    'Produk, bentuk, spesifikasi, volume, kemasan, jadwal, dan pasar tujuan menjadi dasar awal pembahasan.': 'Product, form, specifications, volume, packaging, schedule, and destination market are the starting point for discussion.',
    'Ketersediaan, asal pasok, parameter mutu, dan dokumen yang diperlukan dibahas serta diverifikasi sesuai komoditas.': 'Availability, sourcing origin, quality parameters, and required documents are discussed and verified for each commodity.',
    'Kami mengutamakan komunikasi yang konsisten dan hubungan dagang yang memberi nilai bagi seluruh pihak.': 'We prioritize consistent communication and trade relationships that create value for all parties.',
    'Berbasis di Bekasi, Jawa Barat, PT Solnovis Main Global mengembangkan kemitraan perdagangan komoditas Indonesia.': 'Based in Bekasi, West Java, PT Solnovis Main Global develops trading partnerships for Indonesian commodities.',
    'Mulai dari percakapan yang jelas.': 'Start with a clear conversation.',
    'Hubungi kami melalui email atau WhatsApp untuk berdiskusi tentang sourcing rempah, komoditas pertanian, kebutuhan pembeli, dan koordinasi perdagangan.': 'Contact us by email or WhatsApp to discuss spice sourcing, agricultural commodities, buyer requirements, and trade coordination.',
    'Brief yang terarah membantu kami memahami kebutuhan dan menghindari asumsi atas ketersediaan atau persyaratan produk.': 'A clear brief helps us understand your needs and avoid assumptions about product availability or requirements.',
    'Nama komoditas, bentuk, spesifikasi mutu, asal jika ada preferensi, serta foto atau sampel pembanding bila tersedia.': 'Commodity name, form, quality specifications, preferred origin if any, and reference photos or samples if available.',
    'Estimasi jumlah, frekuensi kebutuhan, kemasan, jadwal, dan metode serah terima yang diharapkan.': 'Estimated quantity, order frequency, packaging, schedule, and preferred handover method.',
    'Negara atau wilayah tujuan, standar pembeli, dan dokumen yang diketahui perlu disiapkan untuk transaksi tersebut.': 'Destination country or region, buyer standards, and any known documents required for the transaction.',
    'Untuk pesan yang lebih cepat, hubungi Founder atau Co-Founder via WhatsApp.': 'For a faster response, contact the Founder or Co-Founder via WhatsApp.',
    'Sertakan informasi berikut saat menghubungi.': 'Include the following information when you contact us.',
    'Mari bicarakan kebutuhan komoditas Anda.': 'Let’s discuss your commodity requirements.',
    'Bagikan produk yang dicari, spesifikasi, estimasi volume, kemasan, jadwal, dan pasar tujuan. Tim kami akan meninjau informasi awal untuk menentukan langkah pembahasan berikutnya.': 'Share the product you are looking for, specifications, estimated volume, packaging, schedule, and destination market. Our team will review the details and propose next steps.',
    'Pilih bahasa': 'Choose language',
    'Jelajahi rempah dan hasil pertanian. Ketersediaan, spesifikasi, dan volume dikonfirmasi untuk setiap permintaan.': 'Explore spices and agricultural products. Availability, specifications, and volumes are confirmed for each inquiry.',
    'Pilihan komoditas biji-bijian untuk kebutuhan pangan dan perdagangan. Varietas dan kriteria mutu dikonfirmasi per permintaan.': 'A selection of grain commodities for food and trade. Varieties and quality criteria are confirmed for each inquiry.',
    'Ketersediaan dan persyaratan produk dikonfirmasi sebelum penawaran.': 'Product availability and requirements are confirmed before an offer is made.',
    'Detail mutu, bentuk, volume, dan kemasan dapat disesuaikan.': 'Quality, form, volume, and packaging details can be tailored.',
    'Ketersediaan dan detail produk diperiksa per permintaan sebelum penawaran disusun.': 'Availability and product details are checked for each inquiry before an offer is prepared.',
    'Kekayaan rempah memerlukan pemahaman produk': 'Understanding Indonesia’s spice diversity',
    'Spesifikasi membantu mempertemukan kebutuhan': 'Specifications help align requirements',
    'Tidak ada satu spesifikasi yang otomatis berlaku untuk semua produk atau pasar. Persyaratan kualitas, keamanan pangan, pelabelan, dan dokumen harus dikonfirmasi untuk jenis komoditas serta negara tujuan.': 'No single specification automatically applies to every product or market. Quality, food safety, labeling, and documentation requirements must be confirmed for the commodity and destination country.',
    'Tim dan badan usaha di balik Solnovis.': 'The people and company behind Solnovis.',
    'Setiap rempah memiliki bentuk, aroma, cara penanganan, dan spesifikasi pasar yang perlu dibahas secara tersendiri.': 'Each spice has distinct forms, aromas, handling needs, and market specifications that should be discussed individually.',
    'Eksportir dan importir perlu memeriksa aturan terbaru melalui otoritas terkait atau penasihat yang kompeten sebelum menyepakati jadwal pengiriman.': 'Exporters and importers should check current rules with relevant authorities or qualified advisers before agreeing on a shipment schedule.',
    '4 Desember 2026': 'December 4, 2026',
    '1 menit baca': '1 min read',
    '2 menit baca': '2 min read',
    'Rempah Nusantara: dari kebun ke pasar global': 'Indonesian Spices: From Farm to Global Markets',
    'Kopi dan kakao Indonesia: nilai dimulai dari penanganan': 'Indonesian Coffee and Cocoa: Value Starts with Handling',
    'Menjaga mutu hasil pertanian dari panen hingga pengiriman': 'Maintaining Agricultural Quality from Harvest to Shipment',
    'Pala, cengkeh, dan lada: mengenali karakter rempah Indonesia': 'Nutmeg, Cloves, and Pepper: Exploring Indonesian Spices',
    'Potensi komoditas pangan dan umbi Indonesia': 'The Potential of Indonesian Food Crops and Tubers',
    'Ekspor hasil pertanian Indonesia: persiapan dari spesifikasi ke pasar': 'Exporting Indonesian Agricultural Products: From Specifications to Market',
    'Mengenali karakter rempah, spesifikasi pembeli, dan pentingnya kesiapan pasok untuk menghubungkan hasil bumi Indonesia dengan pasar.': 'Learn about spice characteristics, buyer specifications, and supply readiness to connect Indonesian produce with global markets.',
    'Memahami bagaimana pemetikan, pengolahan pascapanen, pemilahan, dan penyimpanan membentuk mutu kopi dan kakao.': 'Understand how picking, post-harvest processing, sorting, and storage shape coffee and cocoa quality.',
    'Rangkaian penanganan pascapanen yang direncanakan dengan baik membantu menjaga kondisi dan konsistensi komoditas.': 'Well-planned post-harvest handling helps preserve commodity condition and consistency.',
    'Panduan awal untuk menyelaraskan kebutuhan produk, pasar tujuan, dokumen, pengemasan, dan koordinasi sebelum perdagangan lintas negara.': 'An introductory guide to aligning product needs, destination markets, documentation, packaging, and coordination before cross-border trade.',
    'Memahami kebutuhan produk dan pasar tujuan.': 'Understand product requirements and destination markets.',
    'Dari kebun menuju perdagangan yang bertanggung jawab': 'From farm to responsible trade',
    'Mengenali karakter rempah, spesifikasi pembeli, dan pentingnya kesiapan pasok untuk menghubungkan hasil bumi Indonesia dengan pasar.': 'Learn about spice characteristics, buyer specifications, and supply readiness to connect Indonesian produce with global markets.',
    'Mutu dan Sourcing': 'Quality & Sourcing',
    'Perdagangan Global': 'Global Trade',
    'Komoditas Indonesia': 'Indonesian Commodities',
    'Kembali ke Blog': 'Back to Blog',
    'Bagikan artikel ini': 'Share this article',
    'Salin link': 'Copy link',
    'Artikel lainnya': 'Related articles',
    'Baca artikel': 'Read article',
    'Mitra sourcing dan trading komoditas dari Indonesia.': 'An Indonesian commodity sourcing and trading partner.',
    'Bringing Nature’s Finest to the World. Mitra sourcing dan trading komoditas dari Indonesia.': 'Bringing Nature’s Finest to the World. An Indonesian commodity sourcing and trading partner.',
    'PT Solnovis Main Global, beranda': 'PT Solnovis Main Global, home',
    'Logo Solnovis Main Global': 'Solnovis Main Global logo',
    'Lahan pertanian dan lanskap hijau': 'Agricultural land and green landscape',
    'Hasil pertanian untuk artikel penanganan pascapanen': 'Agricultural produce for the post-harvest handling article',
    'Aneka rempah untuk artikel Rempah Nusantara': 'Assorted spices for the Indonesian spices article',
    'Kopi dan kakao Indonesia': 'Indonesian coffee and cocoa',
    'Katalog Komoditas | PT Solnovis Main Global': 'Commodity Catalog | PT Solnovis Main Global',
    'Blog Pertanian Indonesia | PT Solnovis Main Global': 'Indonesian Agriculture Blog | PT Solnovis Main Global',
    'Ekspor hasil pertanian Indonesia: persiapan dari spesifikasi ke pasar — SOLNOVIS': 'Exporting Indonesian Agricultural Products: From Specifications to Market — SOLNOVIS',
    'Rempah Nusantara: dari kebun ke pasar global — SOLNOVIS': 'Indonesian Spices: From Farm to Global Markets — SOLNOVIS',
    'Kopi dan kakao Indonesia: nilai dimulai dari penanganan — SOLNOVIS': 'Indonesian Coffee and Cocoa: Value Starts with Handling — SOLNOVIS',
    'Menjaga mutu hasil pertanian dari panen hingga pengiriman — SOLNOVIS': 'Maintaining Agricultural Quality from Harvest to Shipment — SOLNOVIS',
    'Pala, cengkeh, dan lada: mengenali karakter rempah Indonesia — SOLNOVIS': 'Nutmeg, Cloves, and Pepper: Exploring Indonesian Spices — SOLNOVIS',
    'Potensi komoditas pangan dan umbi Indonesia — SOLNOVIS': 'The Potential of Indonesian Food Crops and Tubers — SOLNOVIS',
    'Gourmet Planifolia Vanilla — SOLNOVIS': 'Gourmet Planifolia Vanilla — SOLNOVIS',
    'Komoditas unggulan rempah Indonesia': 'Featured Indonesian spice commodities',
    'Kayu manis dan aneka rempah': 'Cinnamon and assorted spices',
    'Lada hitam dan aneka rempah': 'Black pepper and assorted spices',
    'Cengkeh dan rempah': 'Cloves and spices',
    'Jahe segar': 'Fresh ginger',
    'Kapulaga': 'Cardamom',
    'Vanila': 'Vanilla',
    'Biji-bijian hasil pertanian': 'Agricultural grains',
    'Buah dan sayuran': 'Fruit and vegetables',
    'Umbi-umbian hasil pertanian': 'Agricultural tubers',
    'Kategori': 'Category',
    'Tanya komoditas': 'Ask about this commodity',
    'Minta Penawaran': 'Request a Quote',
    'Estimasi volume': 'Estimated volume',
    'Baca artikel': 'Read article',
    'Artikel lainnya': 'Related articles',
    'Tentang Solnovis | PT Solnovis Main Global': 'About Solnovis | PT Solnovis Main Global',
    'Proses Perdagangan | PT Solnovis Main Global': 'Trading Process | PT Solnovis Main Global',
    'Kontak | PT Solnovis Main Global': 'Contact | PT Solnovis Main Global',
    'Komoditas: ': 'Commodity: ',
    'Hubungi Solnovis': 'Contact Solnovis',
    'Halaman kontak': 'Contact page',
    'Mitra Sourcing': 'Sourcing Partner',
    'Produk Pertanian': 'Agricultural Products',
    'Kebutuhan komoditas Anda.': 'Your commodity requirements.',
    'spesifikasi produk dan pasar tujuan.': 'product specifications and destination market.',
    // Homepage chrome that is not part of the CMS dictionary yet.
    'Hasil Bumi': 'Agricultural Produce',
    'Pertanian': 'Agriculture',
    'Bertumbuh bersama potensi hasil bumi Indonesia.': 'Growing with the potential of Indonesian produce.',
    'Aneka rempah kering': 'Assorted dried spices',
    'Sayuran segar hasil pertanian': 'Fresh vegetables from the farm',
    'Lanskap lahan pertanian Indonesia': 'Indonesian farmland landscape',
    'Solnovis Main Global, beranda': 'Solnovis Main Global, home',
    'PT Solnovis Main Global menghubungkan hasil bumi Indonesia dengan pasar domestik dan internasional melalui sourcing komoditas yang tepercaya.': 'PT Solnovis Main Global connects Indonesian produce with domestic and international markets through trusted commodity sourcing.',
    // Catalog detail page.
    'Detail spesifikasi vanili Gourmet Planifolia': 'Specification detail for Gourmet Planifolia vanilla',
    'Gourmet Planifolia Vanilla Grade A+ dari Papua': 'Gourmet Planifolia Vanilla Grade A+ from Papua',
    'Masukkan nama': 'Enter your name',
    'Tulis catatan tambahan...': 'Write any additional notes...',
    // Share bar and tags.
    'Bagikan': 'Share',
    'Salin link': 'Copy link',
    'Ekspor': 'Export',
    'Spesifikasi': 'Specifications',
    'Sourcing': 'Sourcing',
    // Contact modal injected by /public/assets/contact-modal.js.
    'Ceritakan kebutuhan komoditas Anda; pesan akan disiapkan melalui WhatsApp.': 'Tell us about your commodity requirements; your message will be prepared in WhatsApp.',
    'Nama': 'Name',
    'Nama lengkap': 'Full name',
    'Instansi / Perusahaan': 'Company / Institution',
    'Nama instansi atau perusahaan': 'Institution or company name',
    'Alamat Email': 'Email Address',
    'Perihal': 'Subject',
    'Tujuan pesan': 'Purpose of your message',
    'Isi Pesan': 'Message',
    'Tulis pesan Anda...': 'Write your message...',
    'Kirim ke WhatsApp': 'Send via WhatsApp',
    'Nama komoditas': 'Commodity'
  };

  var originalNodes = new WeakMap();
  var originalAttributes = new WeakMap();
  var originalTitle = document.title;
  var currentLanguage = 'id';

  var englishMonths = {
    'januari': 'January', 'februari': 'February', 'maret': 'March', 'april': 'April',
    'mei': 'May', 'juni': 'June', 'juli': 'July', 'agustus': 'August',
    'september': 'September', 'oktober': 'October', 'november': 'November', 'desember': 'December'
  };

  function hasOwn(target, key) {
    return Object.prototype.hasOwnProperty.call(target, key);
  }

  function translateName(name) {
    return hasOwn(translations, name) ? translations[name] : name;
  }

  // Exact dictionary lookups first, then rules for strings the CMS builds at
  // runtime (quantity buttons, share labels, dates, tags). Returns null when
  // nothing matches so the caller can keep the original text.
  function translatePhrase(text) {
    if (hasOwn(translations, text)) return translations[text];

    var tag = text.match(/^#(.+)$/);
    if (tag && hasOwn(translations, tag[1])) return '#' + translations[tag[1]];

    var quantity = text.match(/^(Jumlah pesanan|Kurangi jumlah|Tambah jumlah)\s+(.+)$/);
    if (quantity) {
      var prefixes = {
        'Jumlah pesanan': 'Order quantity for ',
        'Kurangi jumlah': 'Decrease quantity of ',
        'Tambah jumlah': 'Increase quantity of '
      };
      return prefixes[quantity[1]] + translateName(quantity[2]);
    }

    var share = text.match(/^Bagikan via\s+(.+)$/);
    if (share) return 'Share via ' + share[1];

    var closeMenu = text.match(/^(Buka|Tutup) menu$/);
    if (closeMenu) return closeMenu[1] === 'Buka' ? 'Open menu' : 'Close menu';

    var readingTime = text.match(/^(\d+)\s+menit baca$/);
    if (readingTime) return readingTime[1] + ' min read';

    var date = text.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
    if (date && hasOwn(englishMonths, date[2].toLowerCase())) {
      return date[1] + ' ' + englishMonths[date[2].toLowerCase()] + ' ' + date[3];
    }

    return null;
  }

  function setTextNode(node, lang) {
    if (!originalNodes.has(node)) {
      originalNodes.set(node, node.nodeValue);
    }
    var original = originalNodes.get(node);
    var source = original.replace(/\u00a0/g, ' ').trim();
    var prefix = original.match(/^(\s*)/) ? original.match(/^(\s*)/)[1] : '';
    var suffix = original.match(/(\s*)$/) ? original.match(/(\s*)$/)[1] : '';
    var translated = lang === 'en' ? translatePhrase(source) : null;
    node.nodeValue = lang === 'en'
      ? prefix + (translated !== null ? translated : source) + suffix
      : original;
  }

  function setTranslatedAttribute(element, attribute, lang) {
    var originals = originalAttributes.get(element);
    if (!originals) {
      originals = {};
      originalAttributes.set(element, originals);
    }
    if (!Object.prototype.hasOwnProperty.call(originals, attribute)) {
      originals[attribute] = element.getAttribute(attribute);
    }
    var original = originals[attribute];
    if (original === null) return;
    var source = original.replace(/\u00a0/g, ' ').trim();
    var translated = lang === 'en' ? translatePhrase(source) : null;
    element.setAttribute(attribute, lang === 'en' && translated !== null ? translated : original);
  }

  function translateContent(root, lang) {
    if (root.nodeType === Node.TEXT_NODE) {
      if (root.parentElement && !root.parentElement.closest('script,style')) setTextNode(root, lang);
      return;
    }

    if (root.nodeType !== Node.ELEMENT_NODE) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (node.parentElement && !node.parentElement.closest('script,style')) setTextNode(node, lang);
    });

    var selector = '[alt],[aria-label],[placeholder],[title],[content]';
    var elements = [];
    if (root.matches(selector)) elements.push(root);
    root.querySelectorAll(selector).forEach(function (element) { elements.push(element); });
    elements.forEach(function (element) {
      ['alt', 'aria-label', 'placeholder', 'title', 'content'].forEach(function (attribute) {
        if (element.hasAttribute(attribute)) setTranslatedAttribute(element, attribute, lang);
      });
    });
  }

  function applyLanguage(lang) {
    currentLanguage = lang === 'en' ? 'en' : 'id';
    document.documentElement.lang = currentLanguage;
    var translatedTitle = currentLanguage === 'en' ? translatePhrase(originalTitle) : null;
    document.title = translatedTitle !== null ? translatedTitle : originalTitle;
    applyOrderProductValue(currentLanguage);
    document.querySelectorAll('.language-switch button').forEach(function (button) {
      var active = button.dataset.lang === currentLanguage;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    translateContent(document.body, currentLanguage);

    try { localStorage.setItem('solnovis-language', currentLanguage); } catch (e) {}
  }

  var links = document.querySelector('.nav-links');
  var toggle = document.querySelector('.nav-toggle');

  if (links) {
    var path = window.location.pathname.replace(/\/+$/, '') || '/';
    links.querySelectorAll('a:not(.nav-cta)').forEach(function (link) {
      var url;
      try {
        url = new URL(link.href, window.location.origin);
      } catch (e) {
        return;
      }
      var linkPath = url.pathname.replace(/\/+$/, '') || '/';
      var active = linkPath === path
        || (path === '/index.php' && linkPath === '/')
        || ((path === '/public/home' || path === '/public/home/index.html') && linkPath === '/');
      if (active) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  if (links) {
    var cta = links.querySelector('.nav-cta');
    if (!links.querySelector('.language-switch')) {
      var switcher = document.createElement('div');
      switcher.className = 'language-switch';
      switcher.setAttribute('role', 'group');
      switcher.setAttribute('aria-label', 'Pilih bahasa');
      switcher.innerHTML = '<button type="button" data-lang="id" aria-label="Bahasa Indonesia">ID</button><button type="button" data-lang="en" aria-label="English">EN</button>';
      if (cta) links.insertBefore(switcher, cta);
      else links.appendChild(switcher);
      switcher.querySelectorAll('button').forEach(function (button) {
        button.addEventListener('click', function () { applyLanguage(button.dataset.lang); });
      });
    }
  }

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
    });
    links.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Buka menu');
      });
    });
  }

  var lang = 'id';
  try { lang = localStorage.getItem('solnovis-language') === 'en' ? 'en' : 'id'; } catch (e) {}
  applyLanguage(lang);

  // Quote modal: the read-only product field is filled by page scripts with the
  // Indonesian product name, so translate its value whenever the modal opens.
  function translateOrderProductValue() {
    var input = document.querySelector('.cms-order-modal.is-open input[readonly]');
    if (!input) return;
    input.dataset.i18nBase = input.value;
    if (currentLanguage !== 'en') return;
    var translated = translatePhrase(input.value.trim());
    if (translated !== null) input.value = translated;
  }

  function applyOrderProductValue(lang) {
    var input = document.querySelector('.cms-order-modal input[readonly]');
    if (!input || !input.dataset.i18nBase) return;
    var base = input.dataset.i18nBase;
    var translated = lang === 'en' ? translatePhrase(base.trim()) : null;
    input.value = translated !== null ? translated : base;
  }

  var contentObserver = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.type === 'attributes') {
        translateOrderProductValue();
        return;
      }
      if (currentLanguage !== 'en') return;
      mutation.addedNodes.forEach(function (node) {
        translateContent(node, currentLanguage);
      });
    });
  });
  contentObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
})();
