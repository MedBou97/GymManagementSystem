# 7. Birim Testleri

**Sorumlu:** Tum ekip (Derleme: Muntaha)

Bu bolumde her ogrenci icin en az iki birim testi sunulmustur. Her test altinda testin amaci, test kodu, beklenen sonuc ve basarili cikti kaniti bulunmalidir.

## 7.1. Ogrenci 1 Testleri (MUNTAHA FADLELMOLA - 22011937)

### Test 1: Abonelik Aktivasyon Kurali Kontrolu

- **Amac:** Uyenin aktif abonelik durumuna gore yeni abonelik aktivasyon kurallarinin dogru calistigini dogrulamak.
- **Test Kodu:**

```javascript
// TODO: Gercek fonksiyon adi ile guncelle
function test_subscription_activation_rule() {
  const member = { hasActiveSubscription: true };
  const result = canCreateSubscription(member); // TODO
  console.assert(
    result === false,
    "Aktif aboneligi olan uye icin yeni aktivasyon engellenmeli",
  );
}
```

- **Beklenen Sonuc:** Aktif aboneligi olan uye icin ikinci aktif abonelik olusturulamaz.
- **Basarili Cikti Ekrani:** [Ekran goruntusu eklenecek]

### Test 2: Saglik Raporu Gecerlilik Kontrolu

- **Amac:** Saglik raporunun 1 yil gecerlilik varsayimina gore dogru durum dondurdugunu test etmek.
- **Test Kodu:**

```javascript
// TODO: Gercek fonksiyon adi ile guncelle
function test_medical_report_validity() {
  const reportDate = "2025-06-01";
  const checkDate = "2026-05-20";
  const result = isMedicalReportValid(reportDate, checkDate); // TODO
  console.assert(result === true, "Rapor gecerlilik suresi icinde olmali");
}
```

- **Beklenen Sonuc:** Kontrol tarihine gore rapor gecerli ise true donmelidir.
- **Basarili Cikti Ekrani:** [Ekran goruntusu eklenecek]

## 7.2. Ogrenci 2 Testleri

### Test 1: Login Basarisiz Giris Kontrolu

- **Amac:** Hatali kullanici bilgisi ile giris denemesinde hata yonetiminin dogru calistigini dogrulamak.
- **Test Kodu:**

```javascript
// TODO: Gercek fonksiyon adi ile guncelle
function test_login_invalid_credentials() {
  const result = authenticate("wrongUser", "wrongPass"); // TODO
  console.assert(result.success === false, "Hatali giriste basarisiz donmeli");
}
```

- **Beklenen Sonuc:** Sistem basarisiz donmeli ve uygun hata mesaji uretmelidir.
- **Basarili Cikti Ekrani:** [Ekran goruntusu eklenecek]

### Test 2: Zorunlu Alan Dogrulamasi

- **Amac:** Bos alanlarla form gonderiminde dogrulama mekanizmasinin devreye girdigini test etmek.
- **Test Kodu:**

```javascript
// TODO: Gercek fonksiyon adi ile guncelle
function test_required_field_validation() {
  const formData = { username: "", password: "" };
  const result = validateLoginForm(formData); // TODO
  console.assert(
    result.isValid === false,
    "Bos alanlarda dogrulama hatasi donmeli",
  );
}
```

- **Beklenen Sonuc:** Zorunlu alanlar bos ise islem engellenmelidir.
- **Basarili Cikti Ekrani:** [Ekran goruntusu eklenecek]

## 7.3. Ogrenci 3 Testleri

### Test 1: Ekipman Bakim Kaydi Ekleme

- **Amac:** Ekipman bakim kaydi olusturma akisinda kaydin veri yapisina dogru eklendigini dogrulamak.
- **Test Kodu:**

```javascript
// TODO: Gercek fonksiyon adi ile guncelle
function test_add_maintenance_record() {
  const equipmentId = "EQ-001";
  const result = addMaintenanceRecord(equipmentId, {
    cost: 500,
    note: "Periyodik bakim",
  }); // TODO
  console.assert(result.success === true, "Bakim kaydi basariyla eklenmeli");
}
```

- **Beklenen Sonuc:** Kayit basariyla eklenmeli ve ilgili ekipman kaydinda gorunmelidir.
- **Basarili Cikti Ekrani:** [Ekran goruntusu eklenecek]

### Test 2: Ekipman Tamir Kaydi Ekleme

- **Amac:** Tamir kaydinin teknik servis akisi icin dogru sekilde tutuldugunu test etmek.
- **Test Kodu:**

```javascript
// TODO: Gercek fonksiyon adi ile guncelle
function test_add_repair_record() {
  const equipmentId = "EQ-001";
  const result = addRepairRecord(equipmentId, {
    cost: 1200,
    note: "Motor degisimi",
  }); // TODO
  console.assert(result.success === true, "Tamir kaydi basariyla eklenmeli");
}
```

- **Beklenen Sonuc:** Tamir kaydi basariyla olusturulmali ve raporlanabilmelidir.
- **Basarili Cikti Ekrani:** [Ekran goruntusu eklenecek]

## 7.4. Ogrenci 4 Testleri

### Test 1: Butce Ozet Hesaplama

- **Amac:** Yonetici panelindeki butce ozetinin gelir-gider verilerinden dogru hesaplandigini dogrulamak.
- **Test Kodu:**

```javascript
// TODO: Gercek fonksiyon adi ile guncelle
function test_budget_summary_calculation() {
  const income = 10000;
  const expense = 3500;
  const result = calculateBudgetSummary(income, expense); // TODO
  console.assert(result.net === 6500, "Net butce dogru hesaplanmali");
}
```

- **Beklenen Sonuc:** Net butce degeri beklenen matematiksel sonucu vermelidir.
- **Basarili Cikti Ekrani:** [Ekran goruntusu eklenecek]

### Test 2: Rol Bazli Erisim Kontrolu

- **Amac:** Yonetici olmayan kullanicilarin yonetici ekranina erisememesini test etmek.
- **Test Kodu:**

```javascript
// TODO: Gercek fonksiyon adi ile guncelle
function test_role_based_access_control() {
  const user = { role: "member" };
  const result = canAccessManagerPanel(user); // TODO
  console.assert(result === false, "Yonetici olmayan kullanici erisememeli");
}
```

- **Beklenen Sonuc:** Sadece yonetici rolu olan kullanicilar ilgili ekrana erisebilmelidir.
- **Basarili Cikti Ekrani:** [Ekran goruntusu eklenecek]

---

## Test Kaniti Kontrol Listesi

- Her ogrenci icin en az 2 test kodu eklendi.
- Her test icin beklenen sonuc acikca yazildi.
- Her test icin basarili cikti ekran goruntusu eklendi.
- Test kodlarindaki TODO alanlari gercek fonksiyon adlari ile guncellendi.
- Son teslim oncesi tum testlerin tekrar calistigi dogrulandi.
