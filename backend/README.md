# Kampüs Etkinlik API

Express ve MongoDB ile yazılmış, etkinlikleri JSON olarak veren REST API.

## Çalıştırma

```
npm install
npm run seed
npm run dev
```

API http://localhost:3000 adresinde çalışır.

## Ortam değişkenleri

| Değişken | Açıklama |
|----------|----------|
| PORT | Sunucunun portu (varsayılan 3000) |
| MONGODB_URI | MongoDB bağlantı adresi |

`.env.example` dosyasını `.env` olarak kopyala ve kendi MongoDB adresini yaz. Gerçek adresi repoya koyma.

## REST sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|--------|----------|------|----------|------|-------|
| GET | /health | Sunucu durumu | 200 | - | çalışıyor |
| GET | /events | Liste (?search= & ?category=) | 200 | - | çalışıyor |
| GET | /events/upcoming | Yaklaşan etkinlikler, tarihe göre sıralı | 200 | - | çalışıyor |
| GET | /events/:id | Tek etkinlik | 200 | 404 | çalışıyor |
| POST | /events | Yeni etkinlik | 201 | 400 | çalışıyor |
| PATCH | /events/:id | Güncelle | 200 | 400, 404 | çalışıyor |
| DELETE | /events/:id | Sil | 204 | 404 | çalışıyor |

Tarih her yerde "GG-AA-YYYY" biçimindedir, örneğin "15-10-2026".

## Hata biçimi

```json
{ "error": { "message": "Event not found" } }
```