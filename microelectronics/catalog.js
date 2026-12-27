'use strict';
// Brackets in a biography identify the phrase linked to the primary study.
const people = [
  {
    "id": "kircay",
    "name": "Prof. Dr. Ali Kırçay",
    "scholar": "d8ZCAcsAAAAJ",
    "rg": "Ali-Kircay",
    "work": "https://doi.org/10.1016/j.egyr.2024.08.085",
    "en": "Ali Kırçay leads the group’s research on analog integrated circuits and power electronics. His team has designed tunable filters for biomedical signals and [single-phase and three-phase inverters] for solar and wind energy systems.",
    "tr": "Ali Kırçay, grubun analog tümleşik devreler ve güç elektroniği alanındaki çalışmalarını yönetiyor. Ekibiyle birlikte biyomedikal işaretler için ayarlanabilir süzgeçler, güneş ve rüzgâr enerjisi sistemleri için [tek ve üç fazlı eviriciler] tasarladı.",
    "orcid": "0000-0002-2842-1507",
    "topics": [
      "analog",
      "fractional",
      "power"
    ],
    "degrees": [
      [
        "BSc",
        "Fırat",
        "1996"
      ],
      [
        "MSc",
        "Pamukkale",
        "2001"
      ],
      [
        "PhD",
        "Dokuz Eylül",
        "2007"
      ]
    ],
    "source": "https://tracademia.info/en/hoca/ali-kircay/ogrenim"
  },
  {
    "id": "fadilesen",
    "name": "Dr. Fadile Şen",
    "scholar": "DFPK0r0AAAAJ",
    "rg": "Fadile-Sen-2",
    "work": "https://doi.org/10.18466/cbayarfbe.1862145",
    "en": "Fadile Şen studies fractional-order filters and their use in remote sensing. She co-designed a [filter for the 3–30 kHz band] that produces three simultaneous responses from a single input.",
    "tr": "Fadile Şen, kesir mertebeli süzgeçler ve uzaktan algılama üzerine çalışıyor. Ekibiyle birlikte [3–30 kHz bandı için tasarladığı süzgeç], tek bir giriş işaretinden aynı anda üç farklı çıkış üretiyor.",
    "orcid": "0000-0001-5007-5471",
    "topics": [
      "fractional",
      "analog"
    ],
    "degrees": [
      [
        "BSc",
        "Harran",
        "2017"
      ],
      [
        "MSc",
        "Harran",
        "2019"
      ],
      [
        "PhD",
        "Harran",
        "2025"
      ]
    ],
    "source": "https://tezara.org/theses/960857"
  },
  {
    "id": "fzadalar",
    "name": "Dr. Fatma Zuhal Adalar",
    "scholar": "x89dMQgAAAAJ",
    "work": "https://doi.org/10.18466/cbayarfbe.1604126",
    "en": "Fatma Zuhal Adalar designs low-power circuits for biomedical signals. In simulations, she and Ali Kırçay electronically tuned their [low-pass filter] over a frequency range of 1 to 120 kHz.",
    "tr": "Fatma Zuhal Adalar, biyomedikal işaretler için düşük güç tüketimli devreler tasarlıyor. Ali Kırçay ile geliştirdiği [alçak geçiren süzgecin] frekansını benzetimlerde 1 kHz ile 120 kHz arasında elektronik olarak ayarladı.",
    "orcid": "0000-0001-8947-9123",
    "topics": [
      "analog"
    ],
    "degrees": [
      [
        "PhD",
        "Harran",
        "2022"
      ]
    ],
    "source": "https://tezara.org/theses/763701"
  },
  {
    "id": "hasarikarci",
    "name": "Dr. Hasari Karci",
    "scholar": "ecvtmeUAAAAJ",
    "rg": "Hasari-Karci-3",
    "profile": "https://www.harran.edu.tr/personel/hasarikarci%40harran.edu.tr/hrudaben",
    "work": "https://doi.org/10.1016/j.aeue.2023.154608",
    "en": "Hasari Karci uses genetic algorithms to optimise analog circuits. In his work on audio systems, he co-designed [current-mode filters] that adjust the levels of bass and treble.",
    "tr": "Hasari Karci, analog devre tasarımında genetik algoritmalardan yararlanıyor. Ses sistemlerinde bas ve tiz düzeylerini ayarlamak için ekibiyle birlikte [akım modlu süzgeçler] tasarladı.",
    "orcid": "0000-0002-2433-043X",
    "topics": [
      "fractional",
      "signals",
      "analog"
    ],
    "degrees": [
      [
        "BSc",
        "Hacettepe",
        "2001"
      ],
      [
        "MSc",
        "Gaziantep",
        "2005"
      ],
      [
        "PhD",
        "Gaziantep",
        "2015"
      ]
    ],
    "source": "https://doi.org/10.1109/ACCESS.2025.3606359"
  },
  {
    "id": "nbesli",
    "name": "Dr. Nurettin Beşli",
    "scholar": "D1JLqv4AAAAJ",
    "rg": "Nurettin-Besli",
    "work": "https://doi.org/10.1016/j.solmat.2025.113974",
    "en": "Nurettin Beşli uses deep learning to inspect solar panels. His team’s [SolarELTester] identifies individual cells in electroluminescence images and distinguishes five types of cell defect.",
    "tr": "Nurettin Beşli, güneş panellerindeki kusurları derin öğrenme yöntemleriyle inceliyor. Ekibiyle geliştirdiği [SolarELTester], elektrolüminesans (electroluminescence, EL) görüntülerinde hücreleri tek tek belirliyor ve beş farklı kusur türünü ayırt ediyor.",
    "orcid": "0000-0003-3657-1393",
    "topics": [
      "signals",
      "power"
    ],
    "degrees": [
      [
        "BSc",
        "Uludağ",
        "1991"
      ],
      [
        "MSc",
        "University of Southern California",
        "1997"
      ],
      [
        "PhD",
        "Florida Institute of Technology",
        "2004"
      ]
    ],
    "source": "https://wajes.isroset.org/index.php/j/article/download/142/142#page=11"
  },
  {
    "id": "ekremaltinozen",
    "name": "Dr. Ekrem Altınözen",
    "nameTR": "Dr. Öğr. Üyesi Ekrem Altınözen",
    "scholar": "qvOr3aEAAAAJ",
    "rg": "Ekrem-Altinozen",
    "work": "https://doi.org/10.1109/TAP.2023.3262671",
    "en": "Ekrem Altınözen studies microwave sensors and antennas using computational electromagnetics. He and his colleagues modelled how bending and twisting affect the performance of a [flexible antenna operating at 5–6 GHz].",
    "tr": "Ekrem Altınözen, mikrodalga sensörler ve antenler üzerine çalışıyor. Hesaplamalı elektromanyetik yöntemleriyle bükülme ve burulmanın [5–6 GHz bandında çalışan esnek bir antenin] performansını nasıl etkilediğini inceledi.",
    "orcid": "0000-0003-3671-6732",
    "topics": [
      "rf"
    ],
    "degrees": [
      [
        "BSc",
        "Eskişehir Osmangazi",
        "2015"
      ],
      [
        "MSc",
        "University of Nottingham",
        "2018"
      ],
      [
        "PhD",
        "University of Nottingham",
        "2022"
      ]
    ],
    "source": "https://harranemlab.github.io/biography.html"
  },
  {
    "id": "mhsuzer",
    "name": "Dr. Mehmet Hadi Süzer",
    "scholar": "GZptcMQAAAAJ",
    "rg": "Mehmet-Suzer-2",
    "work": "https://doi.org/10.46578/humder.1210812",
    "en": "Mehmet Hadi Süzer develops embedded systems for precision agriculture. His [batteryless soil moisture sensor] transmits readings wirelessly using energy stored in a supercapacitor charged by a solar panel.",
    "tr": "Mehmet Hadi Süzer, hassas tarım için gömülü sistemler geliştiriyor. Tasarladığı [pilsiz toprak nem sensörü], güneş paneliyle şarj edilen bir süper kapasitörden güç alıyor ve ölçümleri kablosuz olarak iletiyor.",
    "orcid": "0000-0002-0083-8757",
    "topics": [
      "agriculture"
    ],
    "degrees": [
      [
        "PhD",
        "",
        ""
      ]
    ],
    "source": "https://www.researchgate.net/profile/Mehmet-Suzer-2"
  },
  {
    "id": "ruknettin",
    "name": "Rüknettin Işık",
    "phdSupervisors": ["kircay", "nbesli"],
    "work": "https://tezara.org/theses/410740",
    "en": "Rüknettin Işık is a lecturer in the Electricity Programme at Harran University and a PhD student jointly supervised by Ali Kırçay and Nurettin Beşli. For his [master’s thesis], he developed an algorithm to track the maximum power point of partially shaded solar arrays.",
    "tr": "Harran Üniversitesi Elektrik Programı’nda öğretim görevlisi olan Rüknettin Işık, doktora çalışmalarını Ali Kırçay ve Nurettin Beşli’nin ortak danışmanlığında sürdürüyor. [Yüksek lisans tezinde] kısmen gölgelenen güneş paneli dizilerinde en yüksek güç noktasını izleyen bir algoritma geliştirdi.",
    "orcid": null,
    "topics": [
      "power"
    ],
    "degrees": [
      [
        "MSc",
        "Harran",
        "2015"
      ]
    ],
    "source": "https://tezara.org/theses/410740"
  }
];

const papers = [
  {
    "date": "2026-10",
    "title": "MCFOA-Based Current-Mode Fractional-Order KHN Filter for Very Low Frequency Applications",
    "authors": "Fadile Şen, Ali Kırçay",
    "journal": "Dicle University Journal of Engineering",
    "issue": "17(3)",
    "doi": "10.24012/dumf.1903618",
    "id": "khn",
    "topics": [
      "fractional",
      "analog"
    ]
  },
  {
    "date": "2026-09",
    "title": "Implementation of Filter Structures in VLF Band for Remote Sensing Systems Using MCFOA",
    "authors": "Fadile Şen, Ali Kırçay, Buket Sonbaş Cobb",
    "journal": "Celal Bayar University Journal of Science",
    "issue": "22(3), 410–435",
    "doi": "10.18466/cbayarfbe.1862145",
    "id": "vlf",
    "topics": [
      "analog"
    ]
  },
  {
    "date": "2026-05",
    "title": "Design of current-mode fractional-order Chebyshev filter with two MCFOAs",
    "authors": "Fadile Şen, Ali Kırçay, Hasari Karci",
    "journal": "AEU – International Journal of Electronics and Communications",
    "issue": "210, 156295",
    "doi": "10.1016/j.aeue.2026.156295",
    "id": "cheby",
    "topics": [
      "fractional",
      "analog"
    ]
  },
  {
    "id": "graphene",
    "topics": [
      "rf"
    ],
    "date": "2026-03",
    "title": "A numerical study of graphene-based nested split-ring terahertz for sensing applications",
    "authors": "Ekrem Altinozen",
    "journal": "Optical and Quantum Electronics",
    "issue": "58, 181",
    "doi": "10.1007/s11082-026-08761-z"
  },
  {
    "date": "2026-01",
    "title": "Deep learning-based fully automatic system for segmentation and defect classification of the solar modules using electroluminescence images",
    "authors": "Mustafa Yusuf Demirci, Nurettin Beşli, Abdülkadir Gümüşçü",
    "journal": "Solar Energy Materials and Solar Cells",
    "issue": "295, 113974",
    "doi": "10.1016/j.solmat.2025.113974",
    "id": "solar",
    "topics": [
      "signals",
      "power"
    ]
  },
  {
    "id": "mos2",
    "topics": [
      "rf"
    ],
    "date": "2026",
    "title": "Graphene-Based Terahertz Metasurface with Molybdenum Disulfide for Refractive Index Sensing Applications",
    "authors": "Ekrem Altinozen",
    "journal": "Sensing and Imaging",
    "issue": "27(1), 62",
    "doi": "10.1007/s11220-026-00758-y"
  },
  {
    "date": "2025-09",
    "title": "The Realization of Current-Mode Electronically Tunable Square-Root Domain Low-pass Filter Based on CMOS Technology for Biomedical Applications",
    "authors": "Fatma Zuhal Adalar, Ali Kırçay",
    "journal": "Celal Bayar University Journal of Science",
    "issue": "21(3), 145–153",
    "doi": "10.18466/cbayarfbe.1604126",
    "id": "biomedical",
    "topics": [
      "analog"
    ]
  },
  {
    "id": "resonator",
    "topics": [
      "rf"
    ],
    "date": "2025-09",
    "title": "Numerical Analysis of a Flexible Interconnect and Ground-Defected Split Ring Resonator for High-Frequency 5G Sensing Applications",
    "authors": "Ekrem Altınözen",
    "journal": "Harran Üniversitesi Mühendislik Dergisi",
    "issue": "10(3), 172–183",
    "doi": "10.46578/humder.1741743"
  },
  {
    "id": "drawings",
    "topics": [
      "signals"
    ],
    "date": "2025-09",
    "title": "Emotion Analysis of Children’s Drawings",
    "authors": "Serdar Çiftçi, Hasari Karci, Neval Karaca, Büşra Söylemez, Halil Koçakoğlu",
    "journal": "IEEE Access",
    "issue": "13, 159730–159748",
    "doi": "10.1109/ACCESS.2025.3606359"
  },
  {
    "id": "nitrogen",
    "topics": [
      "agriculture"
    ],
    "date": "2025-09",
    "title": "Remote Screening of Nitrogen Uptake and Biomass Formation in Irrigated and Rainfed Wheat",
    "authors": "Mehmet Hadi Suzer, Ferit Kiray, Emrah Ramazanoglu, Mehmet Ali Cullu, Nusret Mutlu, Ahmet Yilmaz, Roland Bol, Mehmet Senbayram",
    "journal": "Nitrogen",
    "issue": "6(3), 82",
    "doi": "10.3390/nitrogen6030082"
  },
  {
    "date": "2025-06",
    "title": "Realization of Fractional-Order Current-Mode Multifunction Filter Based on MCFOA for Low-Frequency Applications",
    "authors": "Fadile Şen, Ali Kırçay",
    "journal": "Fractal and Fractional",
    "issue": "9(6), 377",
    "doi": "10.3390/fractalfract9060377",
    "id": "multi",
    "topics": [
      "fractional",
      "analog"
    ]
  },
  {
    "id": "vlf-thesis",
    "topics": [
      "fractional",
      "analog"
    ],
    "date": "2025",
    "authors": "Fadile Şen",
    "title": "VLF-MF uygulamaları için tamsayı ve kesir-mertebeli akım-modlu süzgeç tasarımlarının gerçekleştirilmesi",
    "journal": "Harran University",
    "url": "https://tezara.org/theses/960857",
    "supervisor": "kircay",
    "degree": "phd",
    "issue": "960857"
  },
  {
    "id": "inverters",
    "topics": [
      "power"
    ],
    "date": "2024-12",
    "title": "Renewable power energy management for single and three-phase inverters design",
    "authors": "Reving Masoud Abdulhakeem, Ali Kircay, Rakan Khalil Antar",
    "journal": "Energy Reports",
    "issue": "12, 3096–3113",
    "doi": "10.1016/j.egyr.2024.08.085"
  },
  {
    "id": "pvgan",
    "date": "2024-10",
    "title": "An improved hybrid solar cell defect detection approach using Generative Adversarial Networks and weighted classification",
    "authors": "Mustafa Yusuf Demirci, Nurettin Beşli, Abdülkadir Gümüşçü",
    "journal": "Expert Systems with Applications",
    "issue": "252, 124230",
    "doi": "10.1016/j.eswa.2024.124230",
    "topics": [
      "signals",
      "power"
    ]
  },
  {
    "id": "busbar",
    "date": "2024-08",
    "title": "Efficient Busbar Slip Defects Detection in Photovoltaic Cell Electroluminescence Images",
    "authors": "Sahra Simsek Kaya, Abdülkadir Gümüşçü, Nurettin Beşli",
    "journal": "Adıyaman Üniversitesi Mühendislik Bilimleri Dergisi",
    "issue": "11(23), 363–377",
    "doi": "10.54365/adyumbd.1494765",
    "topics": [
      "signals",
      "power"
    ]
  },
  {
    "date": "2024-03",
    "title": "MO-CCCII-Based Single-Input Multi-Output (SIMO) Current-Mode Fractional-Order Universal and Shelving Filter",
    "authors": "Fadile Şen, Ali Kırçay, Buket Sonbaş Cobb, Akif Akgül",
    "journal": "Fractal and Fractional",
    "issue": "8(4), 181",
    "doi": "10.3390/fractalfract8040181",
    "id": "universal",
    "topics": [
      "fractional",
      "analog"
    ]
  },
  {
    "id": "flexible",
    "topics": [
      "rf"
    ],
    "date": "2023-06",
    "title": "Assessment of the Robustness of Flexible Antennas to Complex Deformations",
    "authors": "Ekrem Altinozen, Ana Vukovic, Phillip Sewell",
    "journal": "IEEE Transactions on Antennas and Propagation",
    "issue": "71(6), 4714–4723",
    "doi": "10.1109/TAP.2023.3262671"
  },
  {
    "date": "2023-05",
    "title": "Current-mode fractional-order shelving filters using MCFOA for acoustic applications",
    "authors": "Fadile Şen, Ali Kırçay, Buket Sonbaş Cobb, Hasari Karci",
    "journal": "AEU – International Journal of Electronics and Communications",
    "issue": "163, 154608",
    "doi": "10.1016/j.aeue.2023.154608",
    "id": "audio",
    "topics": [
      "fractional",
      "analog"
    ]
  },
  {
    "id": "soil",
    "topics": [
      "agriculture"
    ],
    "date": "2023-04",
    "title": "Güneş Paneli ve Süper Kapasitör ile Beslenen Toprak Nem Sensörü",
    "authors": "Mehmet Hadi Suzer",
    "journal": "Harran Üniversitesi Mühendislik Dergisi",
    "issue": "8(1), 1–8",
    "doi": "10.46578/humder.1210812"
  },
  {
    "id": "shelving",
    "date": "2023-04",
    "title": "CCCII Kullanarak Akım Modlu Kesirli Dereceli Basamak Süzgeç Tasarımı",
    "authors": "Betül Öncel, Ali Kırçay",
    "journal": "Harran Üniversitesi Mühendislik Dergisi",
    "issue": "8(1), 54–67",
    "doi": "10.46578/humder.1240123",
    "topics": [
      "fractional",
      "analog"
    ],
    "language": "tr"
  },
  {
    "id": "geometry",
    "date": "2022-08",
    "title": "Systematic Generation of Arbitrary Antenna Geometries",
    "authors": "Ekrem Altinozen, Ian Harrison, Ana Vukovic, Phillip Sewell",
    "journal": "IEEE Transactions on Antennas and Propagation",
    "issue": "70(8), 6377–6387",
    "doi": "10.1109/TAP.2022.3165539",
    "topics": [
      "rf"
    ]
  },
  {
    "id": "elin-thesis",
    "topics": [
      "analog"
    ],
    "date": "2022",
    "authors": "Fatma Zuhal Adalar",
    "title": "Biyomedikal uygulamaları için düşük güçlü/gerilimli akım modlu elın süzgeç tasarımlarının gerçekleştirilmesi",
    "journal": "Harran University",
    "url": "https://tezara.org/theses/763701",
    "supervisor": "kircay",
    "degree": "phd",
    "issue": "763701"
  },
  {
    "id": "ccii",
    "date": "2021-12",
    "title": "CCII Kullanılarak Akım Modlu, Kesirli Dereceli Evrensel Süzgeç Tasarımı ve Gerçekleştirilmesi",
    "authors": "Serkan Kahraman, Ali Kırçay",
    "journal": "Harran Üniversitesi Mühendislik Dergisi",
    "issue": "6(3), 198–211",
    "doi": "10.46578/humder.1024913",
    "topics": [
      "fractional",
      "analog"
    ],
    "language": "tr"
  },
  {
    "id": "sinh",
    "date": "2021-06",
    "title": "Sinh-ortam süzgeçlerinin biyomedikal uygulama örneklerinin incelenmesi",
    "authors": "Fatma Zuhal Adalar, Ali Kırçay",
    "journal": "Dicle University Journal of Engineering",
    "issue": "12(3), 499–514",
    "doi": "10.24012/dumf.955658",
    "topics": [
      "analog"
    ],
    "language": "tr"
  },
  {
    "id": "forest",
    "date": "2020-09",
    "title": "Uydu verilerinden karar ağaçları kullanarak orman yangını tahmini",
    "authors": "Nurettin Beşli, Emin Tenekeci",
    "journal": "Dicle University Journal of Engineering",
    "issue": "11(3), 899–906",
    "doi": "10.24012/dumf.661925",
    "topics": [
      "signals"
    ],
    "language": "tr"
  },
  {
    "id": "genetic",
    "date": "2016",
    "title": "Speciation-based genetic algorithm in analog circuit design",
    "authors": "Hasari Karci, Gülay Tohumoğlu, Arif Nacaroğlu",
    "journal": "Turkish Journal of Electrical Engineering and Computer Sciences",
    "issue": "24(3), 1022–1033",
    "doi": "10.3906/elk-1311-259",
    "topics": [
      "analog"
    ]
  },
  {
    "id": "pv-thesis",
    "topics": [
      "power"
    ],
    "date": "2015",
    "authors": "Rüknettin Işık",
    "title": "Fotovoltaik dizilerin kısmi gölgelenmesi durumunda maksimum güç noktası takibi yapabilen bir algoritmanın geliştirilmesi",
    "journal": "Harran University",
    "url": "https://tezara.org/theses/410740",
    "supervisor": "nbesli",
    "degree": "msc",
    "issue": "410740"
  }
];

const news = [
  {
    "id": "graduate-2027-spring",
    "date": "2026-12-09",
    "en": "Spring 2027 graduate applications",
    "tr": "2026–2027 bahar yarıyılı lisansüstü başvuruları",
    "descEn": "Harran University’s online application period runs from 20 to 30 December 2026. The Graduate School lists the quotas, eligibility requirements and documents for each programme.",
    "descTr": "Harran Üniversitesi lisansüstü programlarına 20–30 Aralık 2026 tarihlerinde çevrim içi başvuru yapılabilir. Program kontenjanları, başvuru koşulları ve gerekli belgeler Lisansüstü Eğitim Enstitüsünün ilanında yer alıyor.",
    "link": "https://www.harran.edu.tr/akademik/enstituler/lisansustu-egitim-enstitusu/duyurular/2026-2027-egitim-ogretim-yili-bahar-yariyili-lisansustu-ogrenci-alim-ilani-4805",
    "category": "graduate",
    "until": "2026-12-30"
  },
  {
    "id": "qualifying-2026-fall",
    "date": "2026-11-10",
    "en": "Doctoral qualifying exam schedule",
    "tr": "Doktora yeterlik sınavı takvimi",
    "descEn": "The Graduate School set 2–27 November 2026 as the application period. Students apply through their department in consultation with their supervisor.",
    "descTr": "Lisansüstü Eğitim Enstitüsü, doktora yeterlik sınavı için başvuru tarihlerini 2–27 Kasım 2026 olarak belirledi. Öğrenciler başvurularını danışmanlarıyla birlikte ilgili ana bilim dalı başkanlığı üzerinden yapar.",
    "link": "https://www.harran.edu.tr/akademik/enstituler/lisansustu-egitim-enstitusu/duyurular/2026-2027-egitim-ogretim-yili-doktora-yeterlik-sinavi-duyurusu-4596",
    "category": "graduate",
    "until": "2026-11-27"
  },
  {
    "id": "tubitak-2209-2026",
    "date": "2026-11-01",
    "en": "TÜBİTAK 2209 project seminar",
    "tr": "TÜBİTAK 2209 proje semineri",
    "descEn": "Harran University announced a 2 November seminar on developing undergraduate research proposals for the TÜBİTAK 2209-A and 2209-B programmes.",
    "descTr": "Harran Üniversitesi, lisans öğrencileri için 2 Kasım 2026 tarihli TÜBİTAK 2209-A ve 2209-B proje geliştirme ve başvuru süreçleri seminerini duyurdu.",
    "link": "https://www.harran.edu.tr/idari/idari-birimler/ortak-dersler-koordinatorlugu/duyurular/tubitak-2209-a-ve-2209-b-proje-gelistirme-ve-basvuru-surecleri-semineri-4532",
    "category": "seminar",
    "until": "2026-11-02"
  },
  {
    "id": "vlf-filters-2026",
    "date": "2026-10-09",
    "en": "New paper on very low frequency filters",
    "tr": "Çok düşük frekanslı süzgeçler üzerine yeni yayın",
    "descEn": "Fadile Şen and Ali Kırçay present a fractional-order filter for very low frequency signals in the Dicle University Journal of Engineering.",
    "descTr": "Fadile Şen ve Ali Kırçay, Dicle Üniversitesi Mühendislik Fakültesi Mühendislik Dergisi’nde yayımlanan çalışmalarında çok düşük frekanslı işaretler için kesir mertebeli süzgeç tasarımını ele aldı.",
    "link": "https://doi.org/10.24012/dumf.1903618",
    "category": "publication"
  },
  {
    "id": "drone-2023",
    "date": "2023-01-11",
    "en": "Precision agriculture at Harran Teknokent",
    "tr": "Harran Teknokent’ten tarımsal ilaçlama dronu",
    "descEn": "Harran University reported that the team including Mehmet Hadi Süzer and Mehmet Şenbayram formed EcoBee at Teknokent to bring its agricultural drones to growers.",
    "descTr": "Harran Üniversitesi, Mehmet Hadi Süzer ve Mehmet Şenbayram’ın da yer aldığı ekibin Teknokent’te EcoBee’yi kurduğunu ve tarımsal ilaçlama dronlarını üreticilere sunduğunu duyurdu.",
    "category": "transfer",
    "link": "https://w3.harran.edu.tr/sayfa.aspx?sid=12756&st=haber"
  }
];
