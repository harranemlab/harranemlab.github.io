'use strict';
// Each feature points to a paper or a thesis ID in catalog.js. Member IDs are shared with the profile URLs.
const fields=[
 {id:'analog',icon:'chip',members:['kircay','fzadalar'],study:'biomedical',figs:['cmos','gain'],
 name:['Analog Integrated Circuits','Analog Tümleşik Devreler'],
 title:['Biomedical integrated circuits','Biyomedikal tümleşik devreler'],
 intro:['We design analog circuits that select the frequency bands of interest in biomedical signals while keeping power consumption low.','Biyomedikal işaretlerde ilgilendiğimiz frekans aralığını düşük güç tüketimiyle seçebilen analog devreler tasarlıyoruz.'],
 highlight:['Changing the bias current tuned the cut-off frequency of a low-pass filter from 1 to 120 kHz in circuit simulations.','Devre benzetimlerinde kutuplama akımı değiştirilerek alçak geçiren süzgecin kesim frekansı 1 kHz ile 120 kHz arasında ayarlandı.'],
 proposal:['How does reducing the supply voltage affect noise in a biomedical filter?','Besleme gerilimini düşürmek biyomedikal bir süzgecin gürültüsünü nasıl etkiler?']},
 {id:'fractional',icon:'wave',members:['fadilesen','hasarikarci','kircay'],study:'multi',figs:['vlf'],
 name:['Fractional-Order Circuits and Systems','Kesir Mertebeli Devreler ve Sistemler'],
 title:['Fractional-order integrated filters','Kesir mertebeli tümleşik süzgeçler'],
 intro:['The order of a filter can be fractional. Choosing that order gives the designer finer control over how sharply the filter separates frequencies in an audio or remote sensing signal.','Süzgecin mertebesini kesirli seçmek, ses ve uzaktan algılama işaretlerinde frekanslar arasındaki geçişin eğimini daha hassas ayarlamayı sağlar.'],
 highlight:['A single current-mode circuit produces low-pass, band-pass and high-pass outputs. Its fractional order gives designers control over the slope of each response.','Tek bir akım modlu devre alçak, bant ve yüksek geçiren çıkışlar üretiyor. Süzgecin mertebesi, frekans yanıtının eğimini belirliyor.'],
 proposal:['How sensitive is a fractional-order filter to component tolerances?','Eleman toleransları kesir mertebeli süzgeçlerin yanıtını ne kadar değiştirir?']},
 {id:'rf',icon:'radio',members:['ekremaltinozen'],study:'flexible',figs:['bending'],
 name:['RF, Microwave and Electromagnetic Sensing','Radyo Frekansı, Mikrodalga ve Elektromanyetik Algılama'],
 title:['Flexible antennas and microwave sensing','Esnek antenler ve mikrodalga ile algılama'],
 intro:['We use electromagnetic models to study radio-frequency (RF) devices, from flexible antennas to resonant sensors that respond to changes in material properties.','Radyo frekansı (radio frequency, RF) devrelerini elektromanyetik modellerle inceliyoruz. Esnek antenlerin yanı sıra malzeme özelliklerindeki değişimlere duyarlı rezonatörler üzerinde çalışıyoruz.'],
 highlight:['How does a 5–6 GHz antenna respond to bending and twisting? Electromagnetic simulations trace the changes in performance as the antenna deforms.','5–6 GHz bandında çalışan bir anten büküldüğünde veya burulduğunda ne olur? Elektromanyetik benzetimler, şekil değişikliğinin anten performansına etkisini gösteriyor.'],
 proposal:['Can we distinguish the effects of bending and material loading on a microwave resonator?','Mikrodalga rezonatöründe bükülme ile malzeme yüklemesinin etkilerini nasıl ayırabiliriz?']},
 {id:'agriculture',icon:'leaf',members:['mhsuzer'],study:'soil',figs:['sensor','diagram','discharge'],
 name:['Embedded Systems and Smart Agriculture','Gömülü Sistemler ve Akıllı Tarım'],
 title:['Batteryless soil moisture sensors','Pilsiz toprak nem sensörleri'],
 intro:['We study how embedded electronics can collect measurements in the field and how remote observations can help assess crop growth.','Tarlada ölçüm yapan gömülü sistemler geliştiriyor, bitki gelişimini uzaktan algılama verileriyle değerlendiriyoruz.'],
 highlight:['A solar panel charges a supercapacitor that powers the wireless sensor after dark. The prototype measures soil moisture every minute and transmits the average every ten minutes.','Güneş panelinin şarj ettiği süper kapasitör, hava karardıktan sonra da kablosuz sensörü besliyor. Prototip toprak nemini dakikada bir ölçüyor ve ölçümlerin ortalamasını on dakikada bir iletiyor.'],
 proposal:['How should a wireless soil sensor adjust its sampling interval as stored energy falls?','Kablosuz toprak sensörü, depolanan enerji azaldıkça ölçüm aralığını nasıl değiştirmeli?']},
 {id:'power',icon:'bolt',members:['kircay','ruknettin'],study:'pv-thesis',figs:[],
 name:['Power Electronics and Renewable Energy','Güç Elektroniği ve Yenilenebilir Enerji'],
 title:['Photovoltaic power optimisation','Fotovoltaik sistemlerde güç optimizasyonu'],
 intro:['We study power conversion in solar and wind systems, including inverter design and the control of solar arrays under uneven illumination.','Güneş ve rüzgâr enerjisi sistemlerinde güç dönüşümünü, evirici tasarımını ve farklı düzeylerde ışık alan güneş paneli dizilerinin denetimini inceliyoruz.'],
 highlight:['Partial shading can create several peaks on a solar array’s power curve. A master’s study tested an algorithm in simulation to find the highest of those peaks.','Kısmi gölge, güneş paneli dizisinin güç eğrisinde birden çok tepe oluşturabiliyor. Yüksek lisans çalışmasında en yüksek tepeyi bulan bir algoritma benzetimle sınandı.'],
 proposal:['How quickly can a controller find the new maximum power point as shadows move?','Gölgeler hareket ettiğinde denetleyici yeni en yüksek güç noktasını ne kadar hızlı bulabilir?']},
 {id:'signals',icon:'grid',members:['nbesli','hasarikarci'],study:'solar',figs:[],
 name:['Intelligent Signal and Image Processing','Akıllı İşaret ve Görüntü İşleme'],
 title:['Solar cell defect detection','Güneş hücrelerinde kusur tespiti'],
 intro:['We study how image analysis can distinguish individual objects in complex scenes and classify the patterns they contain. Applications range from solar modules to drawings.','Görüntü işleme yöntemleriyle karmaşık görüntülerdeki nesneleri ayırıyor, içerdikleri örüntüleri sınıflandırıyoruz. Güneş panelleri ve çizimler bu yöntemlerin iki farklı uygulama alanı.'],
 highlight:['SolarELTester locates cells in electroluminescence images of a solar module and uses deep learning to distinguish five types of defect.','SolarELTester, güneş panelinin elektrolüminesans (electroluminescence, EL) görüntüsündeki hücreleri ayırıyor ve derin öğrenmeyle beş tür kusuru sınıflandırıyor.'],
 proposal:['Can a defect classifier recognise faults in panels from a different manufacturer?','Kusur sınıflandırma modeli başka bir üreticinin panellerindeki hataları da tanıyabilir mi?']}
];
// Figures are cropped, unredrawn panels. The links point to each exact figure and the journal's terms.
const figures={
 vlf:['vlf',5,'5597136',8,423,234,'First-order low-pass circuit used in the related study of very low frequencies','Çok düşük frekanslara ilişkin çalışmadaki birinci mertebe alçak geçiren süzgeç'],
 sensor:['soil',4,'2797510',7,677,314,'The soil moisture sensor with its cover on and removed','Toprak nem sensörünün kapalı ve açık hâli'],
 diagram:['soil',3,'2797510',7,693,597,'Power supply, sensors and wireless transmitter','Güç kaynağı, sensörler ve kablosuz verici'],
 discharge:['soil',5,'2797510',8,699,290,'Measured supercapacitor voltage during discharge in darkness','Karanlıkta boşalan süper kapasitörün ölçülen gerilimi'],
 bending:['resonator',5,'5052471',9,905,359,'Simulated reflection and transmission for a bent split-ring resonator','Bükülen yarık halka rezonatörün benzetimle hesaplanan yansıma ve iletim eğrileri'],
 cmos:['biomedical',7,'4452579',6,942,421,'Transistor-level circuit of a second-order low-pass filter','İkinci mertebe alçak geçiren süzgecin tranzistör düzeyinde devre şeması'],
 gain:['biomedical',8,'4452579',6,811,480,'Simulated gain of the biomedical filter as a function of frequency','Biyomedikal süzgecin benzetimden elde edilen kazanç eğrisi']
};
const projects=[
 {id:'bap-19087',type:'funded',area:'analog',paper:'biomedical',grant:'Harran BAP 19087',
 title:['A tunable low-pass filter for biomedical signals','Biyomedikal işaretler için ayarlanabilir alçak geçiren süzgeç'],
 text:['Adalar and Kırçay designed a second-order circuit whose cut-off frequency can be set electronically. Their paper acknowledges support from Harran University’s Scientific Research Projects Unit.','Adalar ve Kırçay, kesim frekansı elektronik olarak ayarlanabilen ikinci mertebe bir devre tasarladı. Makalede Harran Üniversitesi Bilimsel Araştırma Projeleri Biriminin desteği belirtiliyor.'],
 url:'https://dergipark.org.tr/en/download/article-file/4452579#page=8'},
 {id:'wheat',type:'funded',area:'agriculture',paper:'nitrogen',grant:'GAP BUBAP 5303 · Harran HUBAP 21141',
 title:['Remote monitoring of wheat crops','Buğday gelişiminin uzaktan izlenmesi'],
 text:['Süzer and colleagues compared remote observations of wheat with field measurements of nitrogen uptake and biomass under irrigated and rainfed conditions. The paper lists both project numbers.','Süzer ve çalışma arkadaşları, sulu ve yağışa bağlı koşullarda yetişen buğdayın azot alımını ve biyokütlesini arazi ölçümleriyle belirleyip uzaktan algılama verileriyle karşılaştırdı. Makale iki projeden alınan desteği belirtiyor.'],
 url:'https://www.mdpi.com/2504-3129/6/3/82'},
 {id:'drone',type:'transfer',area:'agriculture',members:['mhsuzer'],
 title:['Agricultural drones at Harran Teknokent','Harran Teknokent’te tarımsal ilaçlama dronları'],
 text:['Researchers in engineering and agriculture developed a spraying drone. The university reported in January 2023 that the team, including Mehmet Hadi Süzer and Mehmet Şenbayram, had founded EcoBee and brought the drones to market.','Mühendislik ve ziraat araştırmacıları bir ilaçlama dronu geliştirdi. Üniversite, Ocak 2023’te Mehmet Hadi Süzer ve Mehmet Şenbayram’ın da yer aldığı ekibin EcoBee’yi kurduğunu ve dronları üreticilere sunduğunu duyurdu.'],
 url:'https://w3.harran.edu.tr/sayfa.aspx?sid=12756&st=haber',demo:'https://w3.harran.edu.tr/sayfa.aspx?sid=11712&st=haber'},
 {id:'conformal',type:'lab',area:'rf',paper:'resonator',
 title:['Flexible radio-frequency structures','Esnek radyo frekansı yapıları'],
 text:['The Applied Electromagnetics Lab studies how bending affects antennas and resonators. A related numerical study compared changes in reflection and transmission for different bending directions.','Uygulamalı Elektromanyetik Laboratuvarında antenlerin ve rezonatörlerin bükülmeye verdiği yanıt inceleniyor. İlgili sayısal çalışmada farklı bükülme yönleri için yansıma ve iletim karşılaştırıldı.'],
 url:'https://harranemlab.github.io/research/flexible-conformal-rf.html'}
];
const calendar=[
 ['apply','2026-12-20','2026-12-30','graduate-2027-spring','Graduate applications','Lisansüstü başvuruları'],
 ['assessment','2027-01-26','2027-01-26','graduate-2027-spring','Assessment or interview where required','Gerekli programlarda bilim sınavı veya mülakat'],
 ['results','2027-01-29','2027-01-29','graduate-2027-spring','Placement results','Yerleştirme sonuçları'],
 ['registration','2027-02-01','2027-02-05','graduate-2027-spring','Registration for admitted candidates','Asıl adayların kesin kayıtları'],
 ['reserve','2027-02-08','2027-02-12','graduate-2027-spring','Registration for reserve candidates','Yedek adayların kesin kayıtları'],
 ['qualifying','2026-11-02','2026-11-27','qualifying-2026-fall','Doctoral qualifying exam applications','Doktora yeterlik sınavı başvuruları'],
 ['seminar','2026-11-02','2026-11-02','tubitak-2209-2026','TÜBİTAK 2209 proposal seminar','TÜBİTAK 2209 proje semineri']
];
