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