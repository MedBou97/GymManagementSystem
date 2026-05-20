# 2. Proje Plani

**Sorumlu:** Abdullah

## 2.1. Proje Alan Tanimi

Bu proje kapsaminda gelistirilen Spor Salonu Yonetim Bilgi Sistemi, spor salonlarinda gunluk operasyonlarin planli, izlenebilir ve dogru bicimde yurutulmesini amaclayan web tabanli bir yonetim cozumudur. Sistem; uyelik ve abonelik islemleri, odeme takibi, saglik raporu gecerlilik denetimi, ekipman bakim-tamir kayitlari ve yonetici duzeyinde butce gorunurlugu gibi temel surecleri tek bir yapi altinda toplamaktadir. Boylece manuel kayitlardan kaynaklanan veri daginikligi, gecikmeli takip ve is gucu kaybi azaltilmaktadir.

Sistemin hedef kullanici gruplari su sekildedir:

- Uye/Abone: Abonelik paketlerini goruntuler, profil ve odeme bilgilerini takip eder.
- Resepsiyon/Personel: Kayit, odeme ve operasyonel sureclerde destek verir.
- Yonetici: Uye, abonelik, ekipman ve butce bilgilerini izler ve yonetir.
- Bakim/Teknik Servis Rolu: Ekipman bakim ve tamir sureclerine iliskin kayitlari tutar.

Sistem tarafindan desteklenen temel fonksiyonlar:

- Abonelik paketlerinin tanimlanmasi ve yonetimi
- Uyelik/profil bilgilerinin kaydedilmesi ve goruntulenmesi
- Odeme hareketlerinin ve butce ozetinin izlenmesi
- Saglik raporu gecerlilik durumunun kontrol edilmesi
- Ekipman bakim ve tamir kayitlarinin yonetilmesi

Proje kapsami, ders hedefleri dogrultusunda calisan bir prototipin gelistirilmesi ve dokumante edilmesi ile sinirlidir.

## 2.2. Kabul ve Kisitlar

Bu alt bolumde, sistemin hangi varsayimlarla tasarlandigi ve hangi sinirlar icinde gelistirildigi tanimlanmistir.

Kabul ve varsayimlar:

- Bir uyenin ayni anda yalnizca bir aktif aboneligi bulunur.
- Saglik raporu gecerlilik suresi bir yil olarak kabul edilir.
- Ekipman bakim islemleri salon icinde, tamir islemleri teknik servis surecinde kaydedilir.
- Yonetici yetkisine sahip kullanicilar idari ekranlara erisebilir.

Teknik ve kapsam kisitlari:

- Sistem, web tabanli prototip seviyesinde uygulanmistir.
- Veri saklama yontemi localStorage tabanlidir; merkezi veritabani kullanilmamistir.
- Harici odeme altyapisi, mobil istemci ve ileri entegrasyonlar kapsam disinda tutulmustur.
- Uc haftalik teslim takvimi nedeniyle kapsam, cekirdek fonksiyonlarla sinirlandirilmistir.

## 2.3. Fizibilite Calismasi

### 2.3.1. Teknik Fizibilite

Proje, HTML, CSS ve JavaScript teknolojileri ile gelistirilmis olup mevcut ekip yetkinligi bu teknolojileri etkin sekilde kullanmaya uygundur. Gelistirme ortami olarak Visual Studio Code ve tarayici gelistirme araclari yeterli teknik altyapiyi saglamistir. localStorage kullanimi prototip asamasinda hizli gelistirme avantajlari sunmakla birlikte, buyuk olcekli ve cok kullanicili senaryolarda sinirlilik olusturabilir.

### 2.3.2. Ekonomik Fizibilite

Calisma, ders kapsaminda dusuk maliyetli bir yapiyla yurutulmustur. Kullanilan araclarin buyuk bolumu acik kaynakli veya ek lisans maliyeti gerektirmemektedir. Bu nedenle projenin dogrudan finansal maliyeti dusuktur; temel kaynak kullanimi ekip uyelerinin zaman ve emek dagilimidir.

### 2.3.3. Zaman Fizibilitesi

Projenin toplam suresi uc hafta olup son teslim tarihi 26 Mayis'tir. Is paketleri ekip uyeleri arasinda paylastirilmis ve paralel ilerleme prensibi benimsenmistir. Ara kontrol noktalarina uyulmasi durumunda, belirlenen kapsam dahilinde teslimin zamaninda tamamlanmasi mumkundur.

### 2.3.4. Sosyal ve Yonetimsel Fizibilite

Takimda gorev dagilimi acik sekilde tanimlanmistir ve her uye belirli bolumlerin birincil sorumlulugunu ustlenmistir. Son kontrol adiminin tum ekip tarafindan birlikte yurutulmesi kalite guvencesini artirmaktadir. Kisa ve duzenli ilerleme toplantilari, koordinasyon risklerini azaltan temel yonetsel yaklasim olarak planlanmistir.

### 2.3.5. Yasal Fizibilite

Sistem egitsel amacli bir prototip oldugundan ticari veri isleme altyapisi kapsaminda degildir. Bununla birlikte, uye bilgileri gibi veriler acisindan gizlilik farkindaligi gozetilmektedir. Olasi bir uretim ortami gecisinde KVKK benzeri veri koruma yukumlulukleri icin ilave teknik ve idari tedbirler alinmasi gerekecektir.

**Fizibilite Sonucu:** Proje; belirlenen kapsam, ekip yetkinligi ve teslim suresi dikkate alindiginda prototip duzeyinde uygulanabilir ve tamamlanabilir niteliktedir.

## 2.4. Proje Is-Zaman Cizelgesi

Bu bolumde, uc haftalik calisma donemi icin gorevlerin zamana yayilimi sunulmaktadir. Gantt diyagraminin gorsel hali rapora ayrica eklenecektir.

### 2.4.1. Gorev-Zaman Plani

| Gorev                                             | Baslangic | Bitis | Sure  | Sorumlu  | Bagimlilik        |
| ------------------------------------------------- | --------- | ----- | ----- | -------- | ----------------- |
| Proje alani, kabul ve kisitlarin netlestirilmesi  | 06.05     | 07.05 | 2 gun | Abdullah | -                 |
| Fizibilite calismasinin yazilmasi                 | 08.05     | 09.05 | 2 gun | Abdullah | Onceki gorev      |
| Gereksinim modelleme ciktilari                    | 10.05     | 13.05 | 4 gun | Taha     | Plan girdileri    |
| OOA/OOD diyagramlarinin hazirlanmasi              | 12.05     | 16.05 | 5 gun | Faaiz    | Gereksinim modeli |
| Gerceklestirme dokumantasyonu                     | 14.05     | 20.05 | 7 gun | Muntaha  | Modelleme ciktisi |
| Birim testlerinin yazimi (uye basi min. 2 test)   | 18.05     | 23.05 | 6 gun | Tum Grup | Gerceklestirme    |
| Gantt, organizasyon ve risk tablosu finalizasyonu | 21.05     | 23.05 | 3 gun | Abdullah | Onceki bolumler   |
| Rapor birlestirme ve son kontrol                  | 24.05     | 25.05 | 2 gun | Tum Grup | Tum gorevler      |
| Final teslim                                      | 26.05     | 26.05 | 1 gun | Tum Grup | Son kontrol       |

### 2.4.2. Gantt Diyagrami Icin Chart-Ready Veri

Asagidaki veri seti, Excel/Google Sheets'e aktarilarak hizli sekilde Gantt grafigine donusturulebilir.

| TaskID | Gorev                                 | BaslangicTarihi | BitisTarihi | SureGun | Sorumlu  |
| ------ | ------------------------------------- | --------------- | ----------- | ------- | -------- |
| T1     | Planlama ve kapsam netlestirme        | 2026-05-06      | 2026-05-07  | 2       | Abdullah |
| T2     | Fizibilite yazimi                     | 2026-05-08      | 2026-05-09  | 2       | Abdullah |
| T3     | Gereksinim modelleme                  | 2026-05-10      | 2026-05-13  | 4       | Taha     |
| T4     | OOA/OOD diyagramlar                   | 2026-05-12      | 2026-05-16  | 5       | Faaiz    |
| T5     | Gerceklestirme dokumantasyonu         | 2026-05-14      | 2026-05-20  | 7       | Muntaha  |
| T6     | Birim testlerinin yazimi              | 2026-05-18      | 2026-05-23  | 6       | Tum Grup |
| T7     | Risk ve yonetim ciktisi finalizasyonu | 2026-05-21      | 2026-05-23  | 3       | Abdullah |
| T8     | Rapor birlestirme ve son kontrol      | 2026-05-24      | 2026-05-25  | 2       | Tum Grup |
| T9     | Final teslim                          | 2026-05-26      | 2026-05-26  | 1       | Tum Grup |

Kilometre taslari:

- M1 (09.05): Planlama ve fizibilite tamamlandi.
- M2 (16.05): Modelleme ve tasarim ciktilari tamamlandi.
- M3 (23.05): Gerceklestirme ve birim testleri tamamlandi.
- M4 (26.05): Rapor teslime hazir hale geldi.

## 2.5. Ekip Organizasyon Semasi ve Gorev Dagilimi

Takim organizasyonu, bolum bazli uzmanlasma ve ortak kalite kontrol ilkesi uzerine kurulmustur.

- **Abdullah (Proje Plani ve Yonetim):** Proje alani tanimi, kabul/kisitlar, fizibilite, Gantt cizelgesi, organizasyon semasi ve risk tablosundan sorumludur. Ayrica takvim uygunlugunu izleyerek bolumler arasi koordinasyonu destekler.
- **Taha (Gereksinim Modellemesi):** Gereksinim ozeti, aktor tanimlari, kullanim senaryosu diyagrami ve senaryo metinlerini olusturur. Gereksinimlerin izlenebilirlik tablosunu hazirlar.
- **Faaiz (Nesneye Dayali Modelleme ve Tasarim):** Uygulama alani ve tasarim sinif diyagramlari ile sequence, activity ve state diyagramlarini uretir. Diyagramlar arasi tutarlilik kontrolunu yapar.
- **Muntaha (Gerceklestirme ve Sistem Dokumantasyonu):** Uygulanan modulleri, kullanilan teknolojileri ve temel ekranlari dokumante eder. Gerceklestirme-tasarim uyumunu raporlar ve test derleme surecine katki sunar.
- **Tum Grup (Birim Testleri ve Son Kontrol):** Her uye en az iki birim testi ve buna ait basarili cikti kaniti sunar. Son teslim oncesi raporun butunsel kalite kontrolu birlikte yapilir.

### Gorev Dagilimi Ozeti

| Uye      | Ana Sorumluluk              | Cikti                                                       |
| -------- | --------------------------- | ----------------------------------------------------------- |
| Abdullah | Bolum 2                     | Planlama metinleri, Gantt, risk tablosu                     |
| Taha     | Bolum 3                     | Gereksinim modeli ve use-case dokumani                      |
| Faaiz    | Bolum 4-5                   | UML analiz ve tasarim diyagramlari                          |
| Muntaha  | Bolum 6 (+ Bolum 7 derleme) | Gerceklestirme dokumani, ekran aciklamalari, test derlemesi |
| Tum Grup | Bolum 7 ve final kontrol    | Birim testleri ve son kalite kontrol                        |

## 2.6. Risk Tablosu

| Risk                                               | Olasilik | Etki   | Onlem                                                                     |
| -------------------------------------------------- | -------- | ------ | ------------------------------------------------------------------------- |
| Takvim kaymasi nedeniyle bolumlerin gecikmesi      | Orta     | Yuksek | Ara teslim tarihleri tanimlanir, iki gunde bir ilerleme kontrolu yapilir. |
| Birim test kanitlarinin eksik kalmasi              | Orta     | Yuksek | Her uye icin test teslim kontrol listesi uygulanir.                       |
| Diyagramlar ile gerceklestirme arasinda uyumsuzluk | Orta     | Yuksek | 24 Mayis tarihinde modelleme-gerceklestirme capraz kontrolu yapilir.      |
| localStorage verilerinin tarayicida silinmesi      | Orta     | Orta   | Test oncesinde yedek veri seti tutulur ve tekrar yukleme adimi planlanir. |
| Son gun rapor birlestirmede bicim bozulmasi        | Yuksek   | Orta   | Ortak rapor sablonu kullanilir, son birlestirme bir gun once tamamlanir.  |
| Ekran goruntulerinin dusuk kalite olmasi           | Orta     | Orta   | Standart cozunurluk ve dosya adlandirma kurali belirlenir.                |
| Surum/cakisma problemi (dosya uzerine yazma)       | Orta     | Orta   | Dosya sahipligi ve duzenleme sirasi acikca tanimlanir.                    |
| Gereksinimlerin net anlasilmamasi                  | Dusuk    | Yuksek | Gereksinimler ekip onayi alinmadan modelleme asamasina gecirilmez.        |
| Kisiye bagimli teslim riski                        | Orta     | Orta   | Kritik bolumler icin yedek destek kisiler belirlenir.                     |
| Son teslim oncesi toplu hata fark edilmesi         | Dusuk    | Yuksek | 25 Mayis'ta tum rapor icin dry-run kontrolu yapilir.                      |

---

Bu bolum, raporun diger bolumleri ile icerik ve terminoloji acisindan tutarli olacak bicimde son teslim diline uygun olarak duzenlenmistir.
