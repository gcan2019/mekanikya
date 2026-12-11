# Metal şekillendirme ailesi — kaynak ve geliştirme kaydı

Tarih: 2026-11-25. Ürünler fiyat/stok/teslim taahhüdü olmayan, talebe göre özel teklif sayfalarıdır.

## “Ürünleri Tartışalım” (6b049618-9a00-83ed-9b7a-4a1ffd4f1907) sohbetinden tamamlanan CAD ve teknik kaynaklar

Kullanıcının paylaştığı tam sohbet dökümü üzerinden daha önce erişilemeyen iki ürünün CAD bağlantıları dahil tüm araştırma kaynakları eksiksiz geri alındı:

1. **Masaüstü Manuel Silindir Sac Kıvırma Makinesi (`manuel-silindir-sac-kivirma-makinesi` — Ürün 14):**
   - CAD ve çizim paketi referansı: ForgeTechDesigns — *Desktop Sheet & Tube Rolling Machine* (Parasolid `.x_t`, PDF teknik resim, DXF): https://www.etsy.com/listing/4509853191/desktop-sheet-tube-rolling-machine
   - Ürün grubu referansı: Say-Mak SR Serisi — https://www.say-mak.com.tr/manuel-silindir-makineleri/sr

2. **Manuel Kollu Kalıplı Boru Bükme Makinesi (`manuel-boru-ve-profil-bukme-makinesi` — Ürün 16A · Açısal Dirsek Bükme):**
   - 3B CAD model referansı (1): Free3D — *Manual Tube Bender* (`tube-bender-5453`): https://free3d.com/3d-model/tube-bender-5453.html
   - 3B CAD montaj referansı (2): Free3D — *TR1 Manual Tube Bender* (`tube-bender-4949`, SolidWorks, STEP, IGES, `.x_t`, Ø48 mm / 0–120° kollu kalıplı yapı): https://free3d.com/3d-model/tube-bender-4949.html
   - İmalat kılavuzu ve teknik çizim referansı (3): Rorty — *Tube Bender #1* (ayaklı stant, uzun çekme kolu, 0–180° değiştirilebilir kalıplı bükme, 29 sayfa teknik çizim ve BOM): https://rorty.net/product/tube-bender-1/

3. **Manuel 3 Toplu Profil ve Boru Kıvırma Makinesi (`manuel-profil-ve-boru-kivirma-makinesi` — Ürün 16B · Kutu Profil / Yay ve Kemer Kıvırma):**
   - 3B CAD referansı (1): GrabCAD — *Manual Pipe Bender with Interchangeable Rollers for Various Profiles*: https://grabcad.com/library/manual-pipe-bender-with-interchangeable-rollers-for-various-profiles-1
   - 3B CAD referansı (2): Cad Crowd — *CAD Design of Manual Tube Bender*: https://www.cadcrowd.com/3d-models/cad-design-of-manual-tube-bender
   - Montaj resmi referansı (3): *ТР1.00000 СБ* (3 toplu kademeli çift plaka ve zincir tahrikli profil kıvırma): https://freelance.ru/portfolio/project/view/193799
   - Ürün grubu referansı: Töreci Makine — https://www.toreci.com.tr/manuel-boru-ve-profil-bukme-makinasi-357738

4. **Manuel Ferforje Spiral Bükme Makinesi (`manuel-ferforje-spiral-bukme-makinesi` — Ürün 30):**
   - 3B CAD referansı: Cults3D — *Manual Scroll Bending Machine* (STEP arşivi): https://cults3d.com/en/3d-model/tool/3d-cad-model-manual-scroll-bending-machine-for-decorative-metalwork
   - Alternatif imalat çizimleri referansı: GizmoPlans — *Scroll Bender & Picket Twister*: https://www.gizmoplans.com/product/scroll-bender-picket-twister/

*Not:* Yukarıdaki üçüncü taraf CAD paketleri ve üretici sayfaları yalnızca mekanik çalışma prensibi ve ürün geliştirme araştırması referansıdır; üçüncü taraf fotoğrafları kopyalanmamış ve rakip kapasite/fiyat değerleri Mekanikya taahhüdü olarak sunulmamıştır.

## Görsel kökeni ve sunum sınırı

- Kullanıcının açık talimatıyla, sitedeki mevcut Mekanikya stüdyo kataloğu görsel diliyle (`talas-hurda-arabasi.png`: saf beyaz `#FFFFFF` stüdyo zemini, `#122d40` kurumsal çelik mavisi gövde ve perçinli `MEKANİKYA` metal plakası) uyumlu üç özgün stüdyo tasarım konsepti görseli üretildi ve `public/images/metal-forming/*.jpg` altına yerleştirildi:
  - `public/images/metal-forming/manuel-silindir-sac-kivirma-makinesi.jpg`
  - `public/images/metal-forming/manuel-boru-ve-profil-bukme-makinesi.jpg`
  - `public/images/metal-forming/manuel-ferforje-spiral-bukme-makinesi.jpg`
- Önceki şematik prensip çizimleri (`public/images/metal-forming/*.svg`) geçmiş çalışma olarak diskte korundu.
- Görseller `✓ Atölyemizden gerçek üretim / uygulama fotoğrafı` rozeti **taşımaz**; hem kartlarda hem ürün detay sayfalarında açıkça **“Mekanikya tasarım konsepti · Özel teklif”** olarak etiketlenmiştir ve stokta hazır seri üretim ürün iddiası içermez.

## Önceki yerel çalışmanın korunması

- Sehpa bileşeni (`components/roller-support-guide.tsx`), `docs/standart-urun-taslaklari.md` ve önceki katalog grup düzeltmeleri aynen korunmuştur.
- Üç metal şekillendirme makinesi Merchant feed (`app/merchant-feed.xml/route.ts`) ve varsayılan fiyat/stok/Offer şeması akışının dışında tutulmaya devam etmektedir.
