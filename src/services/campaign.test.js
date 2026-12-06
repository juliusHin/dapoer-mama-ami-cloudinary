import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isCampaignActive, campaignTimeLeft } from './campaign.js'

const iso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

test('isCampaignActive: false bila tanggal kosong', () => {
  assert.equal(isCampaignActive({ campaign_start: '', campaign_end: '' }), false)
})

test('isCampaignActive: true bila hari ini dalam rentang (termasuk hari batas)', () => {
  const today = iso(new Date())
  assert.equal(isCampaignActive({ campaign_start: today, campaign_end: today }), true)
})

test('isCampaignActive: false bila belum mulai atau sudah lewat', () => {
  assert.equal(isCampaignActive({ campaign_start: '2999-01-01', campaign_end: '2999-12-31' }), false)
  assert.equal(isCampaignActive({ campaign_start: '2000-01-01', campaign_end: '2000-12-31' }), false)
})

test('campaignTimeLeft: null bila kosong, tidak valid, atau sudah lewat', () => {
  assert.equal(campaignTimeLeft(''), null)
  assert.equal(campaignTimeLeft('tanggal-kacau'), null)
  assert.equal(campaignTimeLeft('2000-01-01'), null)
})

test('campaignTimeLeft: sisa waktu tepat menuju akhir hari tanggal end', () => {
  const now = new Date(2026, 11, 7, 12, 0, 0) // 7 Des 2026, 12:00:00
  const left = campaignTimeLeft('2026-12-07', now)
  // akhir hari 23:59:59 → sisa 11 jam 59 menit 59 detik
  assert.equal(left.days, 0)
  assert.equal(left.hours, 11)
  assert.equal(left.minutes, 59)
  assert.equal(left.seconds, 59)
})
