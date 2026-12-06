// Fungsi murni kampanye — dipisah dari firebase.js agar bisa diuji dengan node --test tanpa memuat SDK Firebase.

// Kampanye aktif jika hari ini berada di antara campaign_start dan campaign_end (tanggal ISO).
// Tanggal dihitung lokal (WIB), bukan UTC, agar kampanye tidak mulai/berakhir terlambat 7 jam.
export function isCampaignActive(s) {
  if (!s.campaign_start || !s.campaign_end) return false
  const d = new Date()
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return s.campaign_start <= today && today <= s.campaign_end
}

// Sisa waktu menuju akhir hari campaign_end (23:59:59 lokal WIB) atau null bila sudah lewat/kosong.
// shortcut: end-of-day kasar tanpa jam custom di database; upgrade: field jam bila admin butuh tenggat selain tengah malam
export function campaignTimeLeft(endStr, now = new Date()) {
  if (!endStr) return null
  const [y, m, d] = endStr.split('-').map(Number)
  if (!y || !m || !d) return null
  const end = new Date(y, m - 1, d, 23, 59, 59, 999)
  const secs = Math.floor((end - now) / 1000)
  if (secs <= 0) return null
  return {
    days: Math.floor(secs / 86400),
    hours: Math.floor((secs % 86400) / 3600),
    minutes: Math.floor((secs % 3600) / 60),
    seconds: secs % 60,
  }
}
