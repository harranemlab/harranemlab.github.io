(() => {
  'use strict';

  // Keep the original pages as the sole source of links and contact information.
  const current = new URL(location.href);
  const pageLang = current.searchParams.get("lang") === "tr" ? "tr" : "en";
  const isTR = pageLang === "tr";
  const assets = new URL(".", document.currentScript.src);
  const asset = filename => new URL(filename, assets).href;
  const label = { tr:"Türkçe", en:"English" };
  const mark = { tr:"lab-mark-tr.webp", en:"lab-mark.webp" };
  const alt = { tr:"Harran Üniversitesi Uygulamalı Elektromanyetik Laboratuvarı", en:"Harran University Applied Electromagnetics Lab" };
  const root = new URL("../", assets);
  const withLang = (url, lang) => {
    const result = new URL(url);
    if (lang === "tr") result.searchParams.set("lang", lang);
    else result.searchParams.delete("lang");
    return result;
  };

  function localize() {
    const messages = new Map([
      ["Applied Electromagnetics Lab | Harran University", "Uygulamalı Elektromanyetik Laboratuvarı | Harran Üniversitesi"],
      ["Harran University Applied Electromagnetics Lab — RF and microwave sensing, antennas, computational electromagnetics, material characterization, chipless RFID and physics-guided signal intelligence.", "Harran Üniversitesi Uygulamalı Elektromanyetik Laboratuvarı. Mikrodalga algılama, antenler, hesaplamalı elektromanyetik, malzeme karakterizasyonu, çipsiz RFID ve fizik tabanlı sinyal analizi."],
      ["Skip to content", "İçeriğe geç"],
      ["Applied Electromagnetics Lab", "Uygulamalı Elektromanyetik Laboratuvarı"],
      ["Menu", "Menü"],
      ["Lab navigation", "Laboratuvar menüsü"],
      ["Lab", "Ana sayfa"],
      ["Projects", "Projeler"],
      ["Research", "Araştırma"],
      ["Vision", "Vizyon"],
      ["Capabilities", "Olanaklar"],
      ["Outputs", "Yayınlar"],
      ["Updates", "Haberler"],
      ["Biography", "Özgeçmiş"],
      ["Students", "Öğrenciler"],
      ["Contact", "İletişim"],
      ["About the lab", "Laboratuvar hakkında"],
      ["Lab vision", "Laboratuvar vizyonu"],
      ["Lab on Google Sites", "Google Sites’ta laboratuvar"],
      ["At Harran University, we study how electromagnetic waves interact with materials and structures. We design sensors, antennas and wireless systems, then compare our models with measurements.", "Harran Üniversitesinde elektromanyetik dalgaların malzemeler ve yapılarla nasıl etkileştiğini inceliyoruz. Sensörler, antenler ve kablosuz sistemler tasarlıyor, modellerimizi ölçüm sonuçlarıyla karşılaştırıyoruz."],
      ["Research projects", "Araştırma projeleri"],
      ["Join our lab", "Bize katılın"],
      ["Explore research", "Araştırma alanları"],
      ["Research at Harran", "Harran’da araştırma"],
      ["Current research projects", "Güncel araştırma projeleri"],
      ["Selected publications", "Seçilmiş yayınlar"],
      ["Active", "Devam ediyor"],
      ["Microwave Resonant Sensing", "Mikrodalga rezonatörlerle algılama"],
      ["How can multi-resonant electromagnetic responses improve material and state estimation beyond a single frequency shift?", "Bir malzemenin özelliklerini ve durumunu belirlerken birden çok rezonansı izlemek, tek bir frekans kaymasına göre nasıl bir avantaj sağlar?"],
      ["Resonance", "Rezonans"],
      ["Q-factor", "Kalite faktörü"],
      ["Uncertainty", "Belirsizlik"],
      ["Experimental platform", "Deney düzeneği"],
      ["Chipless RFID & Structural Sensing", "Çipsiz RFID ile yapısal izleme"],
      ["Can passive electromagnetic signatures distinguish structural degradation, cracks, strain, and other state changes with low-complexity interrogation?", "Çipsiz etiketlerden basit bir okuma düzeneğiyle aldığımız sinyallerde çatlak, gerinim ve hasarı ayırt edebilir miyiz?"],
      ["Chipless RFID", "Çipsiz RFID"],
      ["SHM", "Yapısal sağlık izleme"],
      ["Passive sensing", "Pasif algılama"],
      ["Numerical + data", "Benzetim ve veri analizi"],
      ["Terahertz Metasurfaces", "Terahertz metayüzeyler"],
      ["How can tunable resonators and graphene-enabled structures produce interpretable refractive-index sensing signatures?", "Ayarlanabilir rezonatörler ve grafen tabanlı yapılarla kırılma indisi değişimlerini nasıl ölçebilir ve açıklayabiliriz?"],
      ["Graphene", "Grafen"],
      ["Metasurfaces", "Metayüzeyler"],
      ["Established research line", "Yerleşik araştırma alanı"],
      ["Flexible & Conformal RF", "Esnek ve yüzeye uyumlu RF yapıları"],
      ["How robust are antennas, interconnects, and resonant structures when bending, twisting, and combined deformations alter their geometry?", "Eğilme ve burulma, tek başına veya birlikte, antenlerin, ara bağlantıların ve rezonatörlerin performansını nasıl etkiler?"],
      ["Flexible RF", "Esnek RF yapıları"],
      ["Deformation", "Şekil değişimi"],
      ["Full-wave EM", "Tam dalga benzetimi"],
      ["Method development", "Yöntem geliştirme"],
      ["Material Characterization", "Malzeme karakterizasyonu"],
      ["How should waveguide, resonator, and free-space methods be selected and validated for practical dielectric extraction?", "Dielektrik özellikleri belirlemek için dalga kılavuzu, rezonatör ve serbest uzay yöntemleri arasından nasıl seçim yapar ve sonuçları nasıl doğrularız?"],
      ["Waveguide", "Dalga kılavuzu"],
      ["Free-space", "Serbest uzay"],
      ["Cross-cutting", "Ortak araştırma alanı"],
      ["Computational EM & Signal Inference", "Hesaplamalı elektromanyetik ve sinyal analizi"],
      ["How can field physics, simulation, uncertainty, and data-driven models be combined without losing physical interpretability?", "Alan fiziğini, benzetimleri, belirsizliği ve veriye dayalı modelleri, sonuçların fiziksel anlamını koruyarak nasıl birleştirebiliriz?"],
      ["Inverse problems", "Ters problemler"],
      ["ML", "Makine öğrenmesi"],
      ["Benchmarks", "Karşılaştırma"],
      ["Applied electromagnetics", "Uygulamalı elektromanyetik"],
      ["Research areas", "Araştırma alanları"],
      ["The Applied Electromagnetics Lab develops research in high-frequency communication, electromagnetic sensing, computational electromagnetics, and signal intelligence, with an emphasis on physically grounded modelling, measurement, and reproducible analysis.", "Yüksek frekanslı haberleşme, elektromanyetik algılama, hesaplamalı elektromanyetik ve sinyal analizi üzerine çalışıyoruz. Fiziksel modelleri ölçümlerle sınamaya ve analizlerin tekrarlanabilmesine önem veriyoruz."],
      ["COMMUNICATION", "HABERLEŞME"],
      ["High-Frequency Communication", "Yüksek frekanslı haberleşme"],
      ["Phased arrays, microstrip and dielectric antennas, RF front ends, anti-jamming architectures, software-defined radio and RF energy harvesting.", "Faz dizili antenler, mikroşerit ve dielektrik antenler, radyo frekansı (radio frequency, RF) ön uçları, karıştırmaya dayanıklı sistemler, yazılım tanımlı radyo (software-defined radio, SDR) ve RF enerjisi hasadı."],
      ["Antennas", "Antenler"],
      ["RF front ends", "RF ön uçları"],
      ["SENSING", "ALGILAMA"],
      ["High-Frequency Sensing", "Yüksek frekanslı algılama"],
      ["Microwave liquid and refractive-index sensing, RFID sensing, metamaterials, composite characterization and biomedical electromagnetic concepts.", "Mikrodalgalarla sıvıların ve kırılma indisinin ölçümü, RFID tabanlı algılama, metamalzemeler, kompozitlerin karakterizasyonu ve elektromanyetiğin biyomedikal uygulamaları."],
      ["Microwave", "Mikrodalga"],
      ["Metamaterials", "Metamalzemeler"],
      ["COMPUTATION", "HESAPLAMA"],
      ["Computational Electromagnetics", "Hesaplamalı elektromanyetik"],
      ["Full-wave simulation, material modelling, geometry transformation, surrogate modelling, optimization and inverse electromagnetic problems.", "Tam dalga benzetimi, malzeme modelleme, geometrik dönüşümler, vekil modeller, eniyileme ve ters elektromanyetik problemler."],
      ["Optimization", "Eniyileme"],
      ["SIGNALS", "SİNYALLER"],
      ["Machine Learning for Signals", "Sinyal işlemede makine öğrenmesi"],
      ["Feature extraction, classification, anomaly detection, uncertainty-aware analysis and physics-guided interpretation of electromagnetic measurements.", "Elektromanyetik ölçümlerden öznitelik çıkarımı, sınıflandırma, anomali tespiti, belirsizlik analizi ve sonuçların fiziksel modellere dayalı yorumu."],
      ["Features", "Öznitelikler"],
      ["Benchmarking", "Başarım karşılaştırması"],
      ["How we work", "Nasıl çalışıyoruz?"],
      ["The laboratory vision integrates high-frequency communication and sensing with materials, measurement, validation, and machine learning for signals. The objective is to connect electromagnetic mechanisms with measurable, reproducible, and interpretable engineering outcomes.", "Yüksek frekanslı haberleşme ve algılama çalışmalarında malzeme özelliklerini, ölçümleri ve sinyal analizini birlikte ele alıyoruz. Elektromanyetik etkileşimlerin ölçümlere nasıl yansıdığını belirliyor, sonuçları deney ve benzetimlerle doğruluyoruz."],
      ["Physics", "Fizik"],
      ["Structure · materials · fields", "Yapı · malzeme · alanlar"],
      ["Measurement", "Ölçüm"],
      ["VNA · SDR · calibrated experiments", "VNA · SDR · kalibrasyonlu deneyler"],
      ["Data", "Veri"],
      ["S-parameters · resonance · uncertainty", "S parametreleri · rezonans · belirsizlik"],
      ["Inference", "Çıkarım"],
      ["Models · ML · physical interpretation", "Modeller · makine öğrenmesi · fiziksel yorum"],
      ["Technical capabilities", "Teknik olanaklar"],
      ["Measurement and modelling", "Ölçüm ve modelleme"],
      ["Communication", "Haberleşme"],
      ["Antennas · RF front ends · SDR · resilient wireless systems", "Antenler · RF ön uçları · SDR · girişime dayanıklı kablosuz sistemler"],
      ["Sensing", "Algılama"],
      ["Microwave · RFID · metamaterials · materials", "Mikrodalga · RFID · metamalzemeler · malzemeler"],
      ["Computation", "Hesaplama"],
      ["Full-wave modelling · inverse problems · optimization", "Tam dalga modelleme · ters problemler · eniyileme"],
      ["Signal intelligence", "Sinyal analizi"],
      ["Feature extraction · machine learning · uncertainty · inference", "Öznitelik çıkarımı · makine öğrenmesi · belirsizlik · çıkarım"],
      ["Available / established workflow", "Kullanıma hazır"],
      ["Active research capability", "Araştırmalarda etkin"],
      ["Measurement and modelling capabilities", "Ölçüm ve modelleme olanakları"],
      ["Capability", "Çalışma alanı"],
      ["Method / platform", "Yöntem ve donanım"],
      ["Typical regime", "Uygulama aralığı"],
      ["Primary outputs", "Temel çıktılar"],
      ["Status", "Durum"],
      ["S-parameter measurement", "Saçılma parametrelerinin ölçümü"],
      ["Vector network analyser with calibration and fixture-aware workflows", "Vektör ağ analizörü (vector network analyzer, VNA) ile kalibrasyon ve ölçüm düzeneğinin etkilerini dikkate alan ölçümler"],
      ["RF / microwave", "RF ve mikrodalga"],
      ["S11, S21, magnitude, phase", "S₁₁, S₂₁, genlik ve faz"],
      ["Available", "Kullanıma hazır"],
      ["Resonant sensing", "Rezonans tabanlı algılama"],
      ["Resonators, fixtures and controlled perturbation", "Rezonatörler, ölçüm düzenekleri ve kontrollü değişimler"],
      ["Resonant frequency, Q-factor, bandwidth, multi-feature response", "Rezonans frekansı, kalite faktörü, bant genişliği ve diğer yanıt özellikleri"],
      ["Dielectric / material characterization", "Malzemelerin dielektrik özelliklerinin belirlenmesi"],
      ["Waveguide, resonator and free-space strategies selected by specimen and band", "Numuneye ve frekans bandına göre seçilen dalga kılavuzu, rezonatör veya serbest uzay yöntemi"],
      ["Method dependent", "Yönteme bağlı"],
      ["Relative permittivity, loss tangent, uncertainty-aware estimates", "Bağıl dielektrik geçirgenlik, kayıp tanjantı ve tahmin belirsizliği"],
      ["Developing", "Geliştiriliyor"],
      ["Antenna & RF validation", "Antenlerin ve RF sistemlerinin doğrulanması"],
      ["VNA, SDR and compact application-specific arrangements", "VNA, SDR ve uygulamaya özel küçük ölçekli düzenekler"],
      ["Matching, coupling, spectral response, system metrics", "Empedans uyumu, bağlaşım, frekans yanıtı ve sistem başarımı"],
      ["Computational electromagnetics", "Hesaplamalı elektromanyetik"],
      ["Full-wave numerical modelling, geometry transformation and parametric studies", "Tam dalga sayısal modelleme, geometrik dönüşümler ve parametrik incelemeler"],
      ["Fields, S-parameters, sensitivities, deformation response", "Alanlar, S parametreleri, duyarlılıklar ve şekil değişiminin etkileri"],
      ["Python-based feature engineering, machine learning and statistical validation", "Python ile öznitelik çıkarımı, makine öğrenmesi ve istatistiksel doğrulama"],
      ["Measured / simulated data", "Ölçüm ve benzetim verileri"],
      ["Classification, inference, uncertainty and benchmark metrics", "Sınıflandırma, çıkarım, belirsizlik ve karşılaştırma ölçütleri"],
      ["Measurement method and frequency range depend on the device, material, fixture, calibration strategy, specimen dimensions, and required uncertainty. Project-specific feasibility is assessed before experimental work.", "Ölçüm yöntemini ve frekans aralığını cihaza, malzemeye, düzeneğe, kalibrasyon yöntemine, numune boyutlarına ve hedeflenen belirsizliğe göre belirliyoruz. Deney öncesinde her projenin uygulanabilirliğini değerlendiriyoruz."],
      ["Research outputs", "Araştırma çıktıları"],
      ["Full publication profile", "Tüm yayınlar"],
      ["Publications on Google Sites", "Google Sites’ta yayınlar"],
      ["THz sensing", "THz algılama"],
      ["Sensing and Imaging · 27(1) · Article 62", "Sensing and Imaging · 27(1) · Makale 62"],
      ["Problem:", "Araştırma sorusu"],
      ["tunable and polarization-tolerant refractive-index sensing at terahertz frequencies.", "Terahertz frekanslarında kırılma indisini ölçerken sensörü nasıl ayarlayabilir ve polarizasyonun etkisini nasıl azaltabiliriz?"],
      ["Approach:", "Yöntem"],
      ["graphene-enabled dual elliptical-ring metasurface with full-wave analysis of resonance physics.", "Grafen tabanlı çift eliptik halkalı metayüzeyin rezonans davranışı tam dalga benzetimleriyle incelendi."],
      ["Contribution:", "Katkı"],
      ["links tunability, field/current interpretation, and sensing response in a compact numerical platform.", "Aynı sayısal modelde ayarlanabilirlik ve algılama yanıtı, alan ve akım dağılımlarıyla ilişkilendirildi."],
      ["Related project", "İlgili proje"],
      ["THz + ML", "THz ve makine öğrenmesi"],
      ["Optical and Quantum Electronics · 58 · Article 181", "Optical and Quantum Electronics · 58 · Makale 181"],
      ["interpreting tunable THz resonance signatures for sensing.", "Ayarlanabilir THz rezonanslarından hangi algılama bilgilerini elde edebiliriz?"],
      ["nested split-ring/graphene full-wave modelling with S-parameter feature construction and benchmarked classification.", "Grafenli iç içe ayrık halkaların tam dalga benzetimlerinden elde edilen S parametreleriyle öznitelikler oluşturuldu ve sınıflandırıcılar karşılaştırıldı."],
      ["couples electromagnetic response analysis with a comparative supervised-learning stage.", "Elektromanyetik yanıt analizi ile farklı denetimli öğrenme yöntemlerinin başarımı birlikte değerlendirildi."],
      ["Flexible sensing", "Esnek sensörler"],
      ["deformation-sensitive RF behaviour in lightweight conformal structures.", "Yüzeye uyum sağlayan hafif yapılarda şekil değişimi RF yanıtını nasıl etkiler?"],
      ["numerical characterization of a PDMS-based flexible interconnect incorporating a defected-ground split-ring resonator.", "Toprak düzleminde ayrık halka rezonatör bulunan polidimetilsiloksan (polydimethylsiloxane, PDMS) tabanlı esnek bir ara bağlantı sayısal olarak incelendi."],
      ["evaluates bending-related electromagnetic response for high-frequency sensing concepts.", "Eğilmenin elektromanyetik yanıta etkisi yüksek frekanslı algılama uygulamaları açısından değerlendirildi."],
      ["Flexible antennas", "Esnek antenler"],
      ["realistic antenna deformation is more complex than simple cylindrical bending.", "Gerçek kullanım koşullarında silindirik eğilmeden daha karmaşık şekil değişimleri antenleri nasıl etkiler?"],
      ["Green-Coordinates-based spatial manipulation generates spherical, saddle, and twisting deformations for full-wave analysis.", "Green koordinatlarıyla küresel, eyer biçimli ve burulmuş geometriler oluşturularak tam dalga analizleri yapıldı."],
      ["assesses antenna performance robustness under complex in-situ geometric changes.", "Karmaşık şekil değişimlerinde anten performansının ne ölçüde korunduğu belirlendi."],
      ["Geometry modelling", "Geometrik modelleme"],
      ["standard EM workflows struggle to generate arbitrary bent, twisted, and crumpled antenna geometries robustly.", "Eğilmiş, burulmuş ve buruşmuş anten geometrilerini elektromanyetik benzetimler için nasıl güvenilir biçimde oluşturabiliriz?"],
      ["Green Coordinates with distortion compensation.", "Green koordinatları, geometrik bozulmaları telafi eden bir yöntemle birlikte kullanıldı."],
      ["provides a systematic route from complex spatial deformation to EM-ready antenna geometry.", "Karmaşık şekil değişimlerinden elektromanyetik çözüme uygun anten geometrileri üretmek için sistematik bir yöntem sunuldu."],
      ["Software & data", "Yazılım ve veri"],
      ["Research software and datasets", "Araştırma yazılımları ve veri kümeleri"],
      ["Lab GitHub", "Laboratuvarın GitHub sayfası"],
      ["CODE", "KOD"],
      ["PUBLIC CHANNEL", "HERKESE AÇIK"],
      ["Lab GitHub organization", "Laboratuvarın GitHub hesabı"],
      ["Public code and future open research software are released through the lab GitHub organization. Individual tools are cited only when a repository is publicly available.", "Açık kaynak kodlarını ve araştırma yazılımlarımızı GitHub üzerinden paylaşıyoruz. Her yazılımın bağlantısını, ilgili depo erişime açıldığında ekliyoruz."],
      ["Open GitHub", "GitHub’a git"],
      ["DATA", "VERİ"],
      ["IN DEVELOPMENT", "GELİŞTİRİLİYOR"],
      ["Research datasets", "Araştırma veri kümeleri"],
      ["Measurement and simulation datasets are being structured around provenance, calibration context, physical parameters, and reusable benchmark splits.", "Ölçüm ve benzetim verilerini kaynağı, kalibrasyon koşulları ve fiziksel parametreleriyle belgeliyoruz. Karşılaştırmalarda kullanılacak veri bölümlerini yeniden kullanılabilir biçimde düzenliyoruz."],
      ["BENCHMARK", "KARŞILAŞTIRMA"],
      ["Evaluation frameworks", "Değerlendirme yöntemleri"],
      ["Benchmark protocols are being developed to connect electromagnetic features, uncertainty, model comparison, and physically interpretable validation.", "Modelleri elektromanyetik öznitelikler ve ölçüm belirsizliği bakımından karşılaştırmak, sonuçları da fiziksel açıdan doğrulamak için ortak deney protokolleri geliştiriyoruz."],
      ["News & updates", "Haberler ve duyurular"],
      ["Research updates", "Araştırma haberleri"],
      ["All announcements", "Tüm duyurular"],
      ["SEP 2026", "EYL 2026"],
      ["Research architecture expanded", "Proje sayfaları genişletildi"],
      ["The lab site now connects research areas to dedicated project pages, maturity-labelled capabilities, and publication evidence.", "Her araştırma alanından ilgili projelere, kullanılabilir ölçüm ve modelleme olanaklarına ve yayınlara ulaşabilirsiniz."],
      ["Explore projects", "Projeleri inceleyin"],
      ["MAR 2026", "MAR 2026"],
      ["Graphene/MoS₂ THz metasurface study", "Grafen ve MoS₂ tabanlı THz metayüzey"],
      ["A numerical terahertz refractive-index sensing study was published in", "Terahertz frekanslarında kırılma indisi ölçümüne ilişkin sayısal çalışmamız"],
      ["Publication DOI", "Yayının DOI bağlantısı"],
      ["Nested split-ring THz sensing + classification", "İç içe ayrık halkalarla THz algılama ve sınıflandırma"],
      ["A graphene-enabled nested split-ring study combining electromagnetic response features with classifier benchmarking was published in", "Grafenli iç içe ayrık halka yapılarının elektromanyetik yanıtından çıkarılan özniteliklerle sınıflandırıcıları karşılaştırdığımız çalışmamız"],
      ["SEP 2025", "EYL 2025"],
      ["Flexible interconnect and resonator study", "Esnek ara bağlantılar ve rezonatörler"],
      ["Numerical characterization of a PDMS-based flexible RF interconnect with a defected-ground split-ring resonator was published.", "Toprak düzleminde ayrık halka rezonatör bulunan PDMS tabanlı esnek RF ara bağlantısının sayısal analizini yayımladık."],
      ["Academic biography", "Akademik özgeçmiş"],
      ["Academic profile on Google Sites", "Google Sites’ta akademik profil"],
      ["Assistant Professor · Lab Lead & Principal Investigator", "Dr. Öğr. Üyesi · Laboratuvar sorumlusu ve proje yürütücüsü"],
      ["Electrical & Electronics Engineering · Harran University", "Elektrik-Elektronik Mühendisliği Bölümü · Harran Üniversitesi"],
      ["works at the intersection of", ", hesaplamalı elektromanyetik, RF ve mikrodalga mühendisliği, rezonans tabanlı algılama, anten teknolojileri ve sinyal analizi alanlarında çalışmaktadır. Araştırmalarında elektromanyetik kuramı, tam dalga benzetimlerini, deneysel ölçümleri, ters modellemeyi ve veriye dayalı analizi birlikte kullanmaktadır."],
      ["His doctoral research at the University of Nottingham developed spatial-warping methods for representing complex deformations in flexible electromagnetic structures. Current work extends these foundations toward microwave and terahertz resonant sensors, chipless RFID, material characterization, structural sensing, reconfigurable electromagnetic structures, and physics-guided signal intelligence.", "Nottingham Üniversitesindeki doktorasında, esnek elektromanyetik yapıların karmaşık şekil değişimlerini modellemek için uzaysal dönüşüm yöntemleri geliştirdi. Güncel araştırmaları mikrodalga ve terahertz rezonatörlü sensörleri, çipsiz RFID’yi, malzeme karakterizasyonunu, yapısal izlemeyi ve fizik tabanlı sinyal analizini kapsamaktadır."],
      ["Full academic biography", "Ayrıntılı özgeçmiş"],
      ["Collaborate", "İş birliği"],
      ["Academic profile", "Akademik profil"],
      ["PhD", "Doktora"],
      ["Assistant Professor", "Dr. Öğr. Üyesi"],
      ["· Harran University", "· Harran Üniversitesi"],
      ["Vice Chair", "Bölüm Başkan Yardımcısı"],
      ["· Electrical & Electronics Engineering", "· Elektrik-Elektronik Mühendisliği"],
      ["Memberships", "Üyelikler"],
      ["COST Action", "COST Aksiyonu"],
      ["Academic service", "Akademik görev"],
      ["· Peer review,", "· Hakemlik,"],
      ["Academic & professional profiles", "Akademik ve mesleki profiller"],
      ["Google Scholar", "Google Akademik"],
      ["Student research opportunities", "Öğrenciler için araştırma olanakları"],
      ["Undergraduate and graduate students interested in RF, microwave sensing, antennas, SDR, computational electromagnetics, or signal processing may participate through supervised research projects when suitable topics and laboratory capacity are available.", "RF, mikrodalga algılama, antenler, SDR, hesaplamalı elektromanyetik veya sinyal işleme ile ilgilenen lisans ve lisansüstü öğrencileri, uygun proje ve laboratuvar kapasitesi bulunduğunda danışman eşliğinde araştırmalara katılabilir."],
      ["RF & microwave", "RF ve mikrodalga"],
      ["Electromagnetic sensing", "Elektromanyetik algılama"],
      ["Simulation", "Benzetim"],
      ["Signal processing", "Sinyal işleme"],
      ["Research inquiry", "Araştırma için iletişime geçin"],
      ["Acknowledgements", "Teşekkür"],
      ["Industry support", "Sanayi desteği"],
      ["Laboratory equipment support is acknowledged separately from complimentary samples, materials, software access, and development platforms.", "Laboratuvarımıza sağlanan cihaz desteği ile ücretsiz numune, malzeme, yazılım erişimi ve geliştirme kartı desteklerini ayrı başlıklarda sunuyoruz."],
      ["Laboratory equipment support", "Ölçüm cihazı desteği"],
      ["We gratefully acknowledge the support of companies that contribute to our lab by providing low-frequency Digital Multimeters, Waveform Generators, InfiniiVision 1000 X-Series Oscilloscope, and a DC power supply with three outputs.", "Laboratuvarımıza düşük frekans ölçümleri için sayısal multimetreler, dalga biçimi üreteçleri, InfiniiVision 1000 X serisi osiloskop ve üç çıkışlı doğru akım güç kaynağı sağlayan firmalara teşekkür ederiz."],
      ["Complimentary samples & development boards", "Ücretsiz numuneler ve geliştirme kartları"],
      ["We gratefully acknowledge the support of companies that contribute to our lab by providing complimentary samples and development boards.", "Araştırmalarımız için ücretsiz numune ve geliştirme kartı sağlayan firmalara teşekkür ederiz."],
      ["Contact & collaboration", "İletişim ve iş birliği"],
      ["Work with our lab", "Laboratuvarımızla çalışın"],
      ["The laboratory welcomes research collaborations that connect electromagnetic modelling, sensing, RF hardware, materials, measurement, and intelligent signal processing.", "Elektromanyetik modelleme, algılama, RF donanımı, malzeme, ölçüm ve sinyal işleme alanlarında ortak araştırmalara açığız."],
      ["Joint research & publications", "Ortak araştırma ve yayınlar"],
      ["Materials / fabrication collaboration", "Malzeme ve üretim iş birliği"],
      ["Measurement & benchmarking", "Ölçüm ve karşılaştırma"],
      ["Student research projects", "Öğrenci araştırma projeleri"],
      ["Start a conversation", "Bize yazın"],
      ["Vice Chair · Electrical & Electronics Engineering · Harran University", "Bölüm Başkan Yardımcısı · Elektrik-Elektronik Mühendisliği Bölümü · Harran Üniversitesi"],
      ["Email", "E-posta"],
      ["Office", "Ofis telefonu"],
      ["Location", "Adres"],
      ["University profile", "Üniversite profili"],
      ["Harran University", "Harran Üniversitesi"],
      ["Harran University · Şanlıurfa, Türkiye", "Harran Üniversitesi · Şanlıurfa, Türkiye"],
      ["More lab links", "Diğer laboratuvar bağlantıları"],
      ["Student Research", "Öğrenci araştırmaları"],
      ["Harran University Applied Electromagnetics Lab", "Harran Üniversitesi Uygulamalı Elektromanyetik Laboratuvarı"],
      ["Assistant Professor of Electrical and Electronics Engineering", "Elektrik-Elektronik Mühendisliği Bölümü, Dr. Öğr. Üyesi"],
      ["We design microwave sensors and antennas for wireless systems. We combine simulations, measurements and physics-guided machine learning to identify materials and detect changes in shape.", "Kablosuz sistemler için mikrodalga sensörler ve antenler tasarlıyoruz. Malzemeleri tanımlamak ve şekil değişimlerini saptamak için benzetimleri, ölçümleri ve fizik tabanlı makine öğrenmesini birlikte kullanıyoruz."],
      ["is an Assistant Professor at", ", Harran Üniversitesinde doktor öğretim üyesidir ve Uygulamalı Elektromanyetik Laboratuvarındaki araştırmaları yürütmektedir. Hesaplamalı elektromanyetik, radyo frekansı (radio frequency, RF) ve mikrodalga mühendisliği, rezonans tabanlı algılama, anten teknolojileri ve akıllı sinyal işleme üzerine çalışmaktadır."],
      ["His research combines electromagnetic theory, full-wave numerical simulation, experimental measurement, inverse modelling, and data-driven interpretation to develop physically meaningful and practically testable sensing and communication technologies.", "Algılama ve haberleşme teknolojileri geliştirirken elektromanyetik kuramdan, tam dalga benzetimlerinden, deneysel ölçümlerden, ters modellemeden ve veriye dayalı analizden yararlanmaktadır. Geliştirdiği yöntemlerin fiziksel açıdan açıklanabilmesine ve deneyle sınanabilmesine önem vermektedir."],
      ["He received his BSc degree", "Lisans eğitimini {BSc} yılında Eskişehir Osmangazi Üniversitesi Elektrik-Elektronik Mühendisliği Bölümünde yüksek onur derecesiyle tamamladı. Birleşik Krallık’taki Nottingham Üniversitesinde {MSc} yılında yüksek lisansını üstün başarıyla, {PhD} yılında doktorasını tamamladı."],
      ["His doctoral research,", "Doktora tezi"],
      [", investigated computational approaches for representing complex geometrical deformations in flexible electromagnetic structures. The work contributed to modelling and performance assessment of conformal antennas, wearable antennas, flexible interconnects, and other high-frequency components subjected to bending, twisting, and combined deformations.", "kapsamında esnek elektromanyetik yapılardaki karmaşık şekil değişimlerini modellemek için sayısal yöntemler geliştirdi. Bu çalışma, eğilme ve burulmanın yüzeye uyumlu antenlerin, giyilebilir antenlerin, esnek ara bağlantıların ve diğer yüksek frekans bileşenlerinin performansına ayrı ayrı ve birlikte etkilerinin incelenmesine katkı sağladı."],
      ["At Harran University, his current research expands these foundations toward microwave and terahertz resonant sensors, chipless RFID, dielectric material characterization, structural health monitoring, reconfigurable electromagnetic structures, and physics-guided signal intelligence.", "Harran Üniversitesinde mikrodalga ve terahertz rezonatörlü sensörler, çipsiz radyo frekansıyla tanımlama (chipless radio-frequency identification, chipless RFID), malzemelerin dielektrik özelliklerinin belirlenmesi, yapısal sağlık izleme, yeniden yapılandırılabilir elektromanyetik yapılar ve fizik tabanlı sinyal analizi üzerine çalışmaktadır."],
      ["Teaching covers electromagnetic wave theory, communication engineering, antennas, microwave systems, and numerical engineering methods. Student research emphasizes the complete chain from theory and simulation to prototyping, measurement, uncertainty-aware analysis, and reproducible reporting.", "Derslerinde elektromanyetik dalga teorisi, haberleşme mühendisliği, antenler, mikrodalga sistemler ve sayısal yöntemler üzerinde durmaktadır. Öğrenciler araştırmalarında kuram ve benzetimden prototip üretimine, ölçümden belirsizlik analizine kadar tüm aşamaları yürütür ve sonuçları başkalarının da tekrarlayabileceği biçimde raporlar."],
      ["Education", "Eğitim"],
      ["University of Nottingham", "Nottingham Üniversitesi"],
      ["University of Nottingham · First-Class Honours", "Nottingham Üniversitesi · Üstün başarı"],
      ["Eskişehir Osmangazi University · First-Class Honours", "Eskişehir Osmangazi Üniversitesi · Yüksek onur"],
      ["Appointments", "Akademik ve idari görevler"],
      ["Professional activity", "Mesleki faaliyetler"],
      ["Peer review:", "Hakemlik"],
      ["Research interests", "Araştırma alanları"],
      ["Flexible & conformal antennas", "Esnek ve yüzeye uyumlu antenler"],
      ["Physics-guided machine learning", "Fizik tabanlı makine öğrenmesi"],
      ["RF / microwave / mmWave / THz sensors", "RF, mikrodalga, milimetre dalga ve terahertz sensörleri"],
      ["Resonators & metamaterials", "Rezonatörler ve metamalzemeler"],
      ["Structural health monitoring", "Yapısal sağlık izleme"],
      ["Dielectric characterization", "Dielektrik karakterizasyon"],
      ["Measurement uncertainty", "Ölçüm belirsizliği"],
      ["Software-defined radio", "Yazılım tanımlı radyo"],
      ["Parameter extraction", "Parametre kestirimi"],
      ["Research approach", "Araştırma yaklaşımı"],
      ["Five research principles", "Beş araştırma ilkesi"],
      ["Physically interpretable", "Fiziksel yorum"],
      ["Results grounded in electromagnetic mechanisms.", "Bulguları elektromanyetik etkileşimlerle açıklıyoruz."],
      ["Measurement-aware", "Ölçüm koşulları"],
      ["Calibration, noise, tolerances, and uncertainty are explicit.", "Kalibrasyon, gürültü, tolerans ve belirsizlikleri açıkça belirtiyoruz."],
      ["Experimentally feasible", "Deneysel uygulanabilirlik"],
      ["Methods designed around practical RF hardware and constraints.", "Yöntemleri mevcut RF donanımına ve deney koşullarına göre tasarlıyoruz."],
      ["Reproducible", "Tekrarlanabilirlik"],
      ["Datasets, benchmarks, and workflows are defined for reuse.", "Veri kümelerini, karşılaştırma ölçütlerini ve işlem adımlarını yeniden kullanıma uygun biçimde belgeliyoruz."],
      ["Application-oriented", "Uygulamaya uygunluk"],
      ["Sensing, communications, materials, and infrastructure problems drive method choice.", "Yöntemi algılama, haberleşme, malzeme veya altyapı probleminin gereksinimlerine göre seçiyoruz."],
      ["Collaboration", "İş birliği"],
      ["Academic and industrial collaboration", "Üniversite ve sanayi iş birlikleri"],
      ["Collaboration is welcomed in computational electromagnetics, RF and microwave sensing, antenna technologies, chipless RFID, flexible electronics, intelligent RF hardware, material characterization, and physics-guided signal processing.", "Hesaplamalı elektromanyetik, RF ve mikrodalga algılama, anten teknolojileri, çipsiz RFID, esnek elektronik, akıllı RF donanımı, malzeme karakterizasyonu ve fizik tabanlı sinyal işleme alanlarında ortak çalışmalara açığız."],
      ["Lab homepage", "Laboratuvar ana sayfası"],
      ["Chipless RFID & Structural Sensing | Applied Electromagnetics Lab", "Çipsiz RFID ile yapısal izleme | Uygulamalı Elektromanyetik Laboratuvarı"],
      ["Can passive electromagnetic signatures distinguish structural degradation, cracks, strain, and related state changes with low-complexity interrogation?", "Çipsiz radyo frekansıyla tanımlama (chipless radio-frequency identification, chipless RFID) yapılarının pasif elektromanyetik yanıtlarıyla çatlak, gerinim ve hasarı basit bir düzenekte ayırt edebilir miyiz?"],
      ["All projects", "Tüm projeler"],
      ["EXPERIMENTAL PLATFORM", "DENEY DÜZENEĞİ"],
      ["Structure", "Yapı"],
      ["Passive resonant sensing layer", "Pasif rezonans tabanlı algılama katmanı"],
      ["Perturb", "Değişim"],
      ["Crack, degradation or strain state", "Çatlak, hasar veya gerinim"],
      ["Measure", "Ölçüm"],
      ["S-parameter / spectral signature", "Saçılma parametreleri ve spektral izler"],
      ["Interpret", "Yorum"],
      ["Feature-level state discrimination", "Özniteliklere göre yapısal durumların ayırt edilmesi"],
      ["Electromagnetic modelling and evidence", "Elektromanyetik modelleme ve bulgular"],
      ["This research direction focuses on passive resonant structures whose electromagnetic signatures change when the monitored structure changes. The target is not only sensitivity, but separability: different structural states should create measurable, repeatable signature changes that remain interpretable under measurement noise and environmental variation.", "İzlenen yapıda bir değişiklik olduğunda elektromanyetik yanıtı da değişen pasif rezonatörleri inceliyoruz. Duyarlılığın yanı sıra farklı hasar türlerini birbirinden ayırt edebilmeyi de değerlendiriyoruz. Her durumun ölçümlerde tekrarlanabilir bir iz bırakması ve bu izin gürültü veya çevre koşulları değiştiğinde de yorumlanabilmesi gerekiyor."],
      ["Evidence & related work", "Bulgular ve ilgili çalışmalar"],
      ["Research status", "Araştırmanın durumu"],
      ["Active experimental and methodological development. Public outputs will be linked here when released.", "Deneyler ve yöntem geliştirme çalışmaları sürüyor. Sonuçlar yayımlandığında bağlantılarını burada paylaşacağız."],
      ["Methods", "Yöntemler"],
      ["Passive / chipless resonant structures", "Pasif, çipsiz rezonatörler"],
      ["VNA-based interrogation", "Vektör ağ analizörü (vector network analyzer, VNA) ile okuma"],
      ["Controlled displacement / deformation", "Kontrollü yer değiştirme ve şekil değişimi"],
      ["Spectral and topological feature extraction", "Spektral ve topolojik öznitelik çıkarımı"],
      ["Expected / primary outputs", "Temel ve beklenen çıktılar"],
      ["Structural-state signature library", "Yapısal durumlara göre elektromanyetik yanıt arşivi"],
      ["Sensitivity to crack / strain / degradation", "Çatlak, gerinim ve hasara duyarlılık"],
      ["Repeatability and nuisance-factor analysis", "Tekrarlanabilirlik ve ölçümü etkileyen yan etkenlerin analizi"],
      ["Benchmark-ready measurement datasets", "Karşılaştırmalı değerlendirmeye uygun ölçüm verileri"],
      ["Research principle", "Araştırma ilkesi"],
      ["Claims are tied to a measurable or simulatable electromagnetic quantity, with calibration, uncertainty, or model assumptions stated where relevant.", "Her sonucu ölçülebilen veya benzetimle hesaplanabilen bir elektromanyetik niceliğe dayandırıyoruz. İlgili kalibrasyon koşullarını, belirsizlikleri ve model varsayımlarını belirtiyoruz."],
      ["Research connection", "Araştırma süreci"],
      ["Lab workflow", "Laboratuvarda çalışma adımları"],
      ["Physics → measurement or full-wave simulation → structured electromagnetic data → physically interpretable inference.", "Fiziksel model → ölçüm veya tam dalga benzetimi → düzenlenmiş elektromanyetik veriler → fiziksel olarak yorumlanabilir sonuçlar."],
      ["View all active projects", "Devam eden tüm projeler"],
      ["Computational Electromagnetics & Signal Inference | Applied Electromagnetics Lab", "Hesaplamalı elektromanyetik ve sinyal analizi | Uygulamalı Elektromanyetik Laboratuvarı"],
      ["How can field physics, numerical simulation, uncertainty, and data-driven models be combined without losing physical interpretability?", "Elektromanyetik alan kuramını, sayısal benzetimleri, belirsizlik analizini ve veriye dayalı modelleri sonuçların fiziksel anlamını koruyarak nasıl birleştirebiliriz?"],
      ["Computational Electromagnetics & Signal Inference", "Hesaplamalı elektromanyetik ve sinyal analizi"],
      ["CROSS-CUTTING", "ORTAK ARAŞTIRMA ALANI"],
      ["EM model", "Elektromanyetik model"],
      ["Fields and S-parameters", "Alanlar ve saçılma parametreleri"],
      ["Validate", "Doğrulama"],
      ["Measurement / numerical consistency", "Ölçüm ve benzetim sonuçlarının tutarlılığı"],
      ["Represent", "Gösterim"],
      ["Physics-informed features", "Fiziksel modele dayalı öznitelikler"],
      ["Infer", "Çıkarım"],
      ["ML, inverse modelling and uncertainty", "Makine öğrenmesi, ters modelleme ve belirsizlik"],
      ["This cross-cutting project connects high-fidelity electromagnetic simulation and experimental data to reusable inference workflows. Instead of optimizing only predictive accuracy, models are evaluated for stability, uncertainty, feature dependence, and compatibility with the underlying electromagnetic mechanism.", "Bu projede ayrıntılı elektromanyetik benzetimlerle deney verilerini farklı problemlerde yeniden kullanılabilecek analiz yöntemlerinde birleştiriyoruz. Modelleri tahmin doğruluğu, kararlılık, belirsizlik, seçilen özniteliklere bağımlılık ve elektromanyetik etkileşimlerle uyum açısından değerlendiriyoruz."],
      ["THz sensing + classifier benchmarking", "Terahertz algılama ve sınıflandırıcıların karşılaştırılması"],
      ["A 2026 THz sensing study benchmarks multiple supervised classifiers on features derived from simulated electromagnetic response.", "2026’da yayımlanan çalışmada, terahertz sensörünün benzetimle elde edilen elektromanyetik yanıtından öznitelikler çıkarıldı ve farklı denetimli sınıflandırıcılar karşılaştırıldı."],
      ["Geometry-aware EM modelling", "Geometriyi dikkate alan elektromanyetik modelleme"],
      ["Earlier work establishes a rigorous computational route for generating and analysing complex deformed RF structures.", "Önceki çalışmalarda, karmaşık şekil değişimlerine uğrayan radyo frekansı yapılarının geometrilerini oluşturmak ve analiz etmek için sayısal bir yöntem geliştirildi."],
      ["Full-wave simulation", "Tam dalga benzetimi"],
      ["Feature engineering", "Öznitelik mühendisliği"],
      ["Machine-learning benchmarking", "Makine öğrenmesi yöntemlerinin karşılaştırılması"],
      ["Inverse problems and statistical validation", "Ters problemler ve istatistiksel doğrulama"],
      ["Reusable feature pipelines", "Yeniden kullanılabilir öznitelik çıkarım adımları"],
      ["Benchmark protocols", "Karşılaştırma protokolleri"],
      ["Inverse-model validation", "Ters modelin doğrulanması"],
      ["Uncertainty-aware model comparison", "Belirsizliği dikkate alan model karşılaştırması"],
      ["Flexible & Conformal RF | Applied Electromagnetics Lab", "Esnek ve yüzeye uyumlu RF yapıları | Uygulamalı Elektromanyetik Laboratuvarı"],
      ["How robust are antennas, interconnects, and resonant structures when bending, twisting, and combined deformations alter their electromagnetic geometry?", "Eğilme ve burulma, tek başına veya birlikte, antenlerin, ara bağlantıların ve rezonatörlerin geometrisini değiştirdiğinde elektromanyetik performans ne ölçüde korunur?"],
      ["ESTABLISHED RESEARCH LINE", "YERLEŞİK ARAŞTIRMA ALANI"],
      ["Nominal geometry", "Başlangıç geometrisi"],
      ["Antenna / interconnect / resonator", "Anten, ara bağlantı veya rezonatör"],
      ["Warp", "Şekil değişimi"],
      ["Bending, saddle, twist or combined deformation", "Eğilme, eyer biçimi, burulma veya bunların birleşimi"],
      ["Solve", "Çözüm"],
      ["Full-wave electromagnetic response", "Tam dalga elektromanyetik yanıt"],
      ["Assess", "Değerlendirme"],
      ["Robustness and deformation sensitivity", "Performansın korunması ve şekil değişimine duyarlılık"],
      ["Flexible RF devices operate on geometries that are not fixed. This research line develops numerical tools for creating complex deformed geometries and uses them to quantify the effect of deformation on electromagnetic performance. The emphasis is on realistic geometric perturbations and on separating geometry-generation error from true EM response change.", "Esnek radyo frekansı (radio frequency, RF) bileşenlerinin geometrisi kullanım sırasında değişebilir. Karmaşık şekil değişimlerini modellemek ve bunların elektromanyetik performansa etkisini ölçmek için sayısal araçlar geliştiriyoruz. Gerçekçi kullanım koşullarını temsil ederken geometri oluşturma hatasını elektromanyetik yanıttaki gerçek değişimden ayırmaya odaklanıyoruz."],
      ["Robustness of flexible antennas", "Esnek antenlerin performansını koruması"],
      ["Complex spherical, saddle, and twisting deformations are used to assess flexible antenna robustness.", "Küresel ve eyer biçimli eğilmeler ile burulma altında esnek antenlerin performansını ne ölçüde koruduğu incelendi."],
      ["Systematic arbitrary geometry generation", "Farklı anten geometrilerinin sistematik olarak üretilmesi"],
      ["Green Coordinates with distortion compensation are used to generate EM-ready deformed antenna geometries.", "Şekil değiştirmiş anten geometrilerini elektromanyetik analize hazırlamak için Green koordinatları ve geometrik bozulma telafisi kullanıldı."],
      ["Flexible interconnect + DGS SRR", "Esnek ara bağlantı ve ayrık halka rezonatör"],
      ["Numerical study of a PDMS-based flexible interconnect incorporating a defected-ground split-ring resonator.", "Toprak düzleminde ayrık halka rezonatör bulunan polidimetilsiloksan (polydimethylsiloxane, PDMS) tabanlı esnek bir ara bağlantı sayısal olarak incelendi."],
      ["Spatial warping / Green Coordinates", "Uzaysal dönüşüm ve Green koordinatları"],
      ["Geometry distortion compensation", "Geometrik bozulmaların telafisi"],
      ["Deformation-aware performance analysis", "Şekil değişiminin performansa etkisinin analizi"],
      ["EM-ready arbitrary deformed geometries", "Elektromanyetik çözüme uygun, şekil değiştirmiş geometriler"],
      ["Performance-versus-deformation maps", "Şekil değişimine bağlı performans haritaları"],
      ["Robustness metrics", "Performansın korunmasına ilişkin ölçütler"],
      ["Flexible sensing concepts", "Esnek sensör tasarımları"],
      ["Material Characterization | Applied Electromagnetics Lab", "Malzeme karakterizasyonu | Uygulamalı Elektromanyetik Laboratuvarı"],
      ["How should waveguide, resonator, and free-space methods be selected and validated for practical dielectric-property extraction?", "Malzemelerin dielektrik özelliklerini belirlemek için dalga kılavuzu, rezonatör ve serbest uzay yöntemleri arasından nasıl seçim yapar ve sonuçları nasıl doğrularız?"],
      ["METHOD DEVELOPMENT", "YÖNTEM GELİŞTİRME"],
      ["Specimen", "Numune"],
      ["Size, shape and expected properties", "Boyut, biçim ve beklenen özellikler"],
      ["Select method", "Yöntem seçimi"],
      ["Waveguide / resonator / free-space", "Dalga kılavuzu, rezonatör veya serbest uzay"],
      ["Calibrated complex response", "Kalibre edilmiş karmaşık yanıt"],
      ["Extract", "Kestirim"],
      ["εr, tanδ and uncertainty", "εr, tanδ ve belirsizlik"],
      ["Material characterization is treated as an inverse electromagnetic problem whose quality depends on sample geometry, frequency range, calibration, fixture or antenna configuration, dynamic range, and the inversion model. The project develops a method-selection workflow rather than assuming one technique is universally appropriate.", "Malzeme özelliklerinin belirlenmesini bir ters elektromanyetik problem olarak ele alıyoruz. Sonuçların doğruluğu numune geometrisine, frekans aralığına, kalibrasyona, ölçüm düzeneğine veya anten yerleşimine, dinamik aralığa ve ters çözüm modeline bağlıdır. Her numune için bu etkenleri dikkate alan bir yöntem seçme süreci geliştiriyoruz."],
      ["Method development and measurement-workflow integration are active research directions. Public datasets and software will be linked only after release.", "Ölçüm sürecine yeni yöntemler eklemek için çalışıyoruz. Veri kümeleri ve yazılımlar erişime açıldığında bağlantılarını burada paylaşacağız."],
      ["Waveguide characterization", "Dalga kılavuzunda karakterizasyon"],
      ["Resonant techniques", "Rezonans tabanlı yöntemler"],
      ["Free-space transmission / reflection", "Serbest uzayda iletim ve yansıma"],
      ["Inverse parameter extraction", "Ters çözümle parametre kestirimi"],
      ["Method-selection guidance", "Yöntem seçim kılavuzu"],
      ["Complex S-parameter measurements", "Karmaşık saçılma parametrelerinin ölçümü"],
      ["Permittivity / loss-tangent estimates", "Dielektrik geçirgenlik ve kayıp tanjantı kestirimleri"],
      ["Traceable assumptions and uncertainty budget", "Belgelenmiş varsayımlar ve belirsizlik bütçesi"],
      ["Microwave Resonant Sensing | Applied Electromagnetics Lab", "Mikrodalga rezonatörlerle algılama | Uygulamalı Elektromanyetik Laboratuvarı"],
      ["How can multi-resonant electromagnetic responses improve material and state estimation beyond a single resonant-frequency shift?", "Malzeme özelliklerini ve durumunu belirlerken birden çok rezonansı izlemek, tek bir rezonans frekansındaki kaymaya göre nasıl bir avantaj sağlar?"],
      ["ACTIVE RESEARCH", "DEVAM EDEN ARAŞTIRMA"],
      ["Resonator geometry and material interaction", "Rezonatör geometrisi ve malzemeyle etkileşim"],
      ["Interrogate", "Okuma"],
      ["Calibrated VNA response", "Kalibre edilmiş vektör ağ analizörü yanıtı"],
      ["fr, Q, bandwidth, phase and spectral features", "Rezonans frekansı, kalite faktörü, bant genişliği, faz ve spektral öznitelikler"],
      ["State / material estimate with uncertainty", "Belirsizliğiyle birlikte durum veya malzeme tahmini"],
      ["The project treats a resonator as a multi-feature sensing system rather than a one-number sensor. Resonant frequency, Q-factor, bandwidth, phase behaviour, and selected spectral features can be evaluated together, while calibration, fixture effects, fabrication tolerance, and repeatability are carried into interpretation.", "Rezonatörün farklı yanıt özelliklerinin algılamaya katkısını inceliyoruz. Rezonans frekansını, kalite faktörünü, bant genişliğini, fazı ve seçilen spektral öznitelikleri birlikte değerlendiriyoruz. Sonuçları yorumlarken kalibrasyonu, ölçüm düzeneğinin etkisini, üretim toleranslarını ve tekrarlanabilirliği dikkate alıyoruz."],
      ["Related flexible resonator study", "İlgili esnek rezonatör çalışması"],
      ["A PDMS-based flexible interconnect incorporating a defected-ground split-ring resonator was numerically analysed for high-frequency sensing applications.", "Toprak düzleminde ayrık halka rezonatör bulunan polidimetilsiloksan (polydimethylsiloxane, PDMS) tabanlı esnek bir ara bağlantı, yüksek frekanslı algılama uygulamaları için sayısal olarak incelendi."],
      ["Vector network analyser measurements", "Vektör ağ analizörü (vector network analyzer, VNA) ile ölçüm"],
      ["Full-wave electromagnetic simulation", "Tam dalga elektromanyetik benzetimi"],
      ["Controlled material / state perturbation", "Malzeme özelliklerinin veya durumun kontrollü biçimde değiştirilmesi"],
      ["Uncertainty-aware feature extraction", "Belirsizliği dikkate alan öznitelik çıkarımı"],
      ["Repeatable S-parameter datasets", "Tekrarlanabilir saçılma parametresi ölçümleri"],
      ["Resonance-feature extraction", "Rezonans özniteliklerinin çıkarılması"],
      ["Sensitivity and repeatability analysis", "Duyarlılık ve tekrarlanabilirlik analizi"],
      ["Physics-guided classification or regression where justified", "Uygun durumlarda fizik tabanlı sınıflandırma veya regresyon"],
      ["Terahertz Metasurfaces | Applied Electromagnetics Lab", "Terahertz metayüzeyler | Uygulamalı Elektromanyetik Laboratuvarı"],
      ["How can tunable resonators and graphene-enabled metasurfaces produce interpretable refractive-index sensing signatures at terahertz frequencies?", "Ayarlanabilir rezonatörler ve grafen tabanlı metayüzeylerle terahertz frekanslarında kırılma indisi değişimlerini nasıl ölçebilir ve açıklayabiliriz?"],
      ["NUMERICAL + DATA-DRIVEN", "SAYISAL VE VERİYE DAYALI"],
      ["Design", "Tasarım"],
      ["Graphene / resonator geometry", "Grafen ve rezonatör geometrisi"],
      ["Simulate", "Benzetim"],
      ["Full-wave THz response", "Tam dalga terahertz yanıtı"],
      ["Explain", "Açıklama"],
      ["Fields, currents and resonance shifts", "Alanlar, akımlar ve rezonans kaymaları"],
      ["Multi-feature sensing / classification", "Birden çok öznitelikle algılama ve sınıflandırma"],
      ["The work studies how geometry, tunable surface conductivity, field localization, and multi-frequency response interact in THz sensing structures. A core goal is to keep the link between the electromagnetic mechanism and the data-driven interpretation visible, rather than treating classification as a detached post-processing step.", "Terahertz sensörlerinde geometri, ayarlanabilir yüzey iletkenliği, alanın belirli bölgelerde yoğunlaşması ve farklı frekanslardaki yanıtlar arasındaki ilişkileri inceliyoruz. Sınıflandırma sonuçlarını, bu sonuçlara yol açan elektromanyetik etkileşimlerle birlikte yorumluyoruz."],
      ["Graphene/MoS₂ metasurface", "Grafen ve MoS₂ tabanlı metayüzey"],
      ["Graphene-enabled dual elliptical-ring metasurface studied for terahertz refractive-index sensing.", "Grafen tabanlı çift eliptik halkalı bir metayüzey, terahertz frekanslarında kırılma indisi algılama amacıyla incelendi."],
      ["Nested split-ring THz sensor", "İç içe ayrık halkalı terahertz sensörü"],
      ["Graphene-assisted nested split-ring resonator analysed with S-parameter features and multiple supervised classifiers.", "Grafenli iç içe ayrık halka rezonatör, saçılma parametrelerinden çıkarılan öznitelikler ve farklı denetimli sınıflandırıcılarla analiz edildi."],
      ["Full-wave electromagnetic modelling", "Tam dalga elektromanyetik modelleme"],
      ["Graphene conductivity tuning", "Grafenin iletkenliğinin ayarlanması"],
      ["Parametric resonance studies", "Parametrik rezonans incelemeleri"],
      ["Feature construction and classifier benchmarking", "Öznitelik oluşturma ve sınıflandırıcıların karşılaştırılması"],
      ["Tunable THz response maps", "Ayarlanabilir terahertz yanıt haritaları"],
      ["Refractive-index sensitivity metrics", "Kırılma indisine duyarlılık ölçütleri"],
      ["Field/current interpretation", "Alan ve akım dağılımlarının yorumu"],
      ["Benchmark classification of response features", "Yanıt özniteliklerine göre sınıflandırma başarımının karşılaştırılması"]
    ]);
    // Substitute only translatable labels around names, numbers and place names.
    function translate(value) {
      const text = value.trim().replace(/\s+/g, " ");
      if (!text) return value;
      let result = messages.get(text);
      if (result === undefined) {
        if (text === ", PhD") return "";
        if (text.startsWith("Academic biography of Dr. ")) result = "Uygulamalı Elektromanyetik Laboratuvarı sorumlusunun akademik özgeçmişi.";
        else if (text.startsWith("Contact Dr. ")) result = "E-posta gönderin";
        else if (text.includes(", PhD | ")) result = "Dr. " + text.split(", PhD | ")[0] + " | " + messages.get("Applied Electromagnetics Lab");
        else if (text.endsWith(", PhD")) result = "Dr. " + text.slice(0,-5);
        else if (text.startsWith("Research led by ")) result = text.replace("Research led by ", "Laboratuvar sorumlusu ");
        else if (text.startsWith("Dr. ") && text.includes(" works at the intersection of ")) result = text.split(" works at the intersection of ")[0] + messages.get("works at the intersection of");
        else if (text.startsWith("Dr. ") && text.includes(" is an Assistant Professor at ")) result = text.split(" is an Assistant Professor at ")[0] + messages.get("is an Assistant Professor at");
        else if (text.includes(" · Ext. ")) result = text.replace(" · Ext. ", " · Dahili ");
        else if (text.startsWith("Faculty of Engineering,")) result = text.replace("Faculty of Engineering", "Mühendislik Fakültesi").replace(" Block", " Blok").replace("3rd Floor", "3. Kat").replace(" Campus", " Yerleşkesi");
        else if (text.startsWith("He received his BSc degree") && text.match(/\b\d{4}\b/g)?.length === 3) {
          const [bsc,msc,phd] = text.match(/\b\d{4}\b/g);
          result = messages.get("He received his BSc degree").replace("{BSc}",bsc).replace("{MSc}",msc).replace("{PhD}",phd);
        } else if (/^(BSc|MSc|PhD) · \d{4}$/.test(text)) {
          const [degree, year] = text.split(" · ");
          result = ({BSc:"Lisans", MSc:"Yüksek lisans", PhD:"Doktora"})[degree] + " · " + year;
        } else if (text.startsWith("· University of Nottingham,")) result = text.replace("University of Nottingham", "Nottingham Üniversitesi");
        else if (/^IEEE .* since \d{4}$/.test(text)) {
          const [group, year] = text.split(" since ");
          result = group.replace(" member","") + " üyesi (" + year + "–)";
        } else return value;
      }
      return value.slice(0, value.indexOf(value.trim())) + result + value.slice(value.trimEnd().length);
    }

    document.documentElement.lang = "tr";
    const profileName = document.querySelector(".profile-summary h1")?.firstChild;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest("script, style, noscript, .pub-rich h3, [data-year]")) continue;
      node.data = node === profileName ? "Dr. " + node.data : translate(node.data);
    }
    for (const attr of ["aria-label","title","data-column"]) {
      for (const el of document.querySelectorAll("[" + attr + "]")) el.setAttribute(attr, translate(el.getAttribute(attr)));
    }
    for (const el of document.querySelectorAll(".update-card p > em")) {
      if (el.nextSibling?.textContent === ".") el.nextSibling.textContent = " dergisinde yayımlandı.";
    }
    for (const el of document.querySelectorAll(".pub-rich h3, #bio em")) {
      el.lang = "en";
      if (el.nextSibling?.textContent.startsWith("kapsamında")) el.after(" ");
      if (el.parentElement.textContent.trim() === "Hakemlik npj Flexible Electronics") {
        el.previousSibling.textContent = "";
        el.after(" dergisinde hakemlik");
      }
    }
    document.title = translate(document.title);
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = translate(description.content);
    for (const el of document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]')) el.content = document.title;
    for (const el of document.querySelectorAll('meta[property="og:description"],meta[name="twitter:description"]')) el.content = description.content;
    for (const el of document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]')) el.content = asset(mark.tr);
    for (const el of document.querySelectorAll('meta[property="og:image:width"],meta[property="og:image:height"]')) el.content = "1254";
    for (const el of document.querySelectorAll('meta[property="og:image:alt"],meta[name="twitter:image:alt"],meta[property="og:site_name"]')) el.content = alt.tr;
    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.content = "tr_TR";
    const footLogo = document.querySelector(".footer-brand img");
    if (footLogo) { footLogo.src = asset(mark.tr); footLogo.height = 54; }
    for (const link of document.querySelectorAll("a[href]")) {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) continue;
      const dest = new URL(link.href);
      if (dest.origin === root.origin && dest.pathname.startsWith(root.pathname) &&
          /^(?:index\.html|biography\.html|research\/[\w-]+\.html)?$/.test(dest.pathname.slice(root.pathname.length))) {
        link.href = withLang(dest, "tr").href;
      }
    }
  }
  if (isTR) localize();

  const canonical = document.querySelector('link[rel="canonical"]');
  const permanent = new URL(canonical?.href || current.href);
  permanent.hash = "";
  if (canonical) canonical.href = withLang(permanent, pageLang).href;
  for (const el of document.querySelectorAll('meta[property="og:url"]')) el.content = canonical.href;
  for (const lang of ["tr","en","x-default"]) {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = lang;
    link.href = withLang(permanent,lang).href;
    document.head.append(link);
  }

  const mast = document.querySelector(".masthead");
  const row = document.createElement("div");
  row.className = "top-row";
  row.append(...mast.children);
  mast.append(row);
  const nav = document.createElement("nav");
  nav.className = "site-languages";
  nav.setAttribute("aria-label", isTR ? "Sayfa dili" : "Page language");
  for (const lang of ["tr", "en"]) {
    const link = document.createElement("a");
    link.lang = link.hreflang = lang;
    link.title = label[lang];
    link.setAttribute("aria-label", label[lang]);
    link.textContent = lang.toUpperCase();
    if (lang === pageLang) link.setAttribute("aria-current","page");
    link.href = withLang(current, lang).href;
    nav.append(link);
  }
  row.append(nav);
  function syncSection() {
    for (const link of nav.children) link.hash = location.hash;
  }
  window.addEventListener("hashchange", syncSection);
  window.addEventListener("pageshow", syncSection);

  // The homepage logo can also be changed without changing the page language.
  const originalLogo = document.querySelector(".lab-logo");
  if (originalLogo) {
    const identity = document.createElement("div");
    identity.className = "lab-identity";
    const frame = document.createElement("div");
    frame.id = "lab-mark";
    frame.setAttribute("aria-live","polite");
    const controls = document.createElement("div");
    controls.className = "logo-languages";
    controls.setAttribute("role","group");
    controls.setAttribute("aria-label", isTR ? "Logo dili" : "Logo language");
    const caption = document.createElement("span");
    caption.className = "logo-label";
    caption.textContent = "Logo";
    caption.setAttribute("aria-hidden","true");
    controls.append(caption);
    const select = lang => {
      for (const img of frame.children) img.hidden = img.lang !== lang;
      for (const button of controls.querySelectorAll("button")) button.setAttribute("aria-pressed",String(button.lang === lang));
    };
    originalLogo.replaceWith(identity);
    for (const lang of ["tr","en"]) {
      const img = lang === "en" ? originalLogo : new Image();
      img.lang = lang;
      img.className = "lab-logo";
      img.alt = alt[lang];
      img.height = img.width = lang === "en" ? 768 : 1254;
      img.fetchPriority = pageLang === lang ? "high" : "auto";
      img.src = asset(mark[lang]);
      frame.append(img);
      const button = document.createElement("button");
      button.type = "button";
      button.lang = lang;
      button.setAttribute("aria-controls",frame.id);
      button.textContent = label[lang];
      button.addEventListener("click", () => select(lang));
      controls.append(button);
    }
    select(pageLang);
    identity.append(frame,controls);
  }

  // Keep all links visible when scripting is unavailable.
  const menu = document.querySelector('#site-menu');
  const toggle = document.querySelector('[data-menu]');
  const header = toggle.closest('header');
  const compact = window.matchMedia('(max-width: 960px)');
  function showMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = isTR ? (open ? 'Kapat' : 'Menü') : (open ? 'Close' : 'Menu');
  }

  toggle.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) showMenu(false);
  });
  document.addEventListener('click', event => {
    if (menu.classList.contains('open') && !toggle.contains(event.target)) showMenu(false);
  });
  header.addEventListener('focusout', event => {
    if (!header.contains(event.relatedTarget)) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      showMenu(false);
      toggle.focus();
    }
  });
  compact.addEventListener('change', () => showMenu(false));
  toggle.hidden = false;
  header.classList.add('enhanced');

  // On the homepage, highlight the section beneath the sticky navigation.
  const sections = [...menu.querySelectorAll('a[href^="#"]')].map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);

  if (sections.length) {
    let pending = false;
    function updateSection() {
      pending = false;
      const y = 90 + Math.min(innerHeight * 0.12, 100);
      let current = sections[0];
      for (const item of sections) {
        if (item.section.getBoundingClientRect().top <= y) current = item;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3) {
        current = sections[sections.length - 1];
      }
      for (const item of sections) {
        if (item === current) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      }
    }
    function scheduleUpdate() {
      if (!pending) requestAnimationFrame(updateSection);
      pending = true;
    }
    window.addEventListener('scroll', scheduleUpdate, {passive:true});
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    updateSection();
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
})();
