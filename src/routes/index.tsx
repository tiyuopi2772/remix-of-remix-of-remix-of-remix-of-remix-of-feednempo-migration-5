import { createFileRoute } from "@tanstack/react-router";
import { deliverFile, slideImageUrl } from "@/lib/slide-export";
import {
  ArrowRight,
  Award,
  CircleCheck,
  FolderOpen,
  GraduationCap,
  TrendingUp,
  BedDouble,
  CalendarDays,
  Camera,
  Clapperboard,
  CodeXml,
  Coffee,
  Flame,
  Globe,
  Handshake,
  Instagram,
  Lightbulb,
  Megaphone,
  Palette,
  Rocket,
  Sparkles,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { z } from "zod";

import activityBackgroundAsset from "@/assets/nempo-kegiatan-karakter-bg.jpg.asset.json";
import benefitBackgroundAsset from "@/assets/nempo-manfaat-karakter-bg.jpg.asset.json";
import careerBackgroundAsset from "@/assets/nempo-jenjang-bg.jpg.asset.json";
import requirementBackgroundAsset from "@/assets/nempo-syarat-bg.jpg.asset.json";
import interestBackgroundAsset from "@/assets/nempo-community-minat-bg.jpg.asset.json";
import communityBackgroundAsset from "@/assets/nempo-community-wilayah-bg.jpg.asset.json";
import backgroundAsset from "@/assets/nempo-tahun-baru-bg.jpg.asset.json";
import logoAsset from "@/assets/nempo-logo.png.asset.json";
import registrationBackgroundAsset from "@/assets/nempo-pendaftaran-bg.jpg.asset.json";
import promoBackgroundAsset from "@/assets/nempo-ggs-promo-wajah-cewek-bg.jpg.asset.json";
import promoPageAsset from "@/assets/nempo-promo-ggs-halaman.jpg.asset.json";
import memeGiftAsset from "@/assets/nempo-ggs-meme-kado.jpg.asset.json";
import memeNailAsset from "@/assets/nempo-ggs-meme-nail-art.jpg.asset.json";
import memeCreambathAsset from "@/assets/nempo-ggs-meme-creambath.jpg.asset.json";
import memeMassageAsset from "@/assets/nempo-ggs-meme-massage.jpg.asset.json";
import memeBodyAsset from "@/assets/nempo-ggs-meme-lulur-masker.jpg.asset.json";
import memeWaxingAsset from "@/assets/nempo-ggs-meme-waxing.jpg.asset.json";
import memeTotokAsset from "@/assets/nempo-ggs-meme-totok-masker.jpg.asset.json";
import memePermingAsset from "@/assets/nempo-ggs-meme-perming-cowok.jpg.asset.json";
import memeKeratinAsset from "@/assets/nempo-ggs-meme-keratin-cowok-pendek.jpg.asset.json";
import memeCoverAsset from "@/assets/nempo-ggs-meme-sampul-cium-ketek.jpg.asset.json";
import memeCoverSceneAsset from "@/assets/nempo-ggs-meme-sampul-adegan.mp4.asset.json";
import memeCoverVideoAsset from "@/assets/nempo-slide-18-video.mp4.asset.json";
import gscCube from "@/assets/gsc_kubus_foto.jpg.asset.json";
import gscHall from "@/assets/gsc_ruang_dalam.jpg.asset.json";
import locationVideo from "@/assets/nempo-slide-30-kubus-preview.mp4.asset.json";
import locationVideoHd from "@/assets/nempo-slide-30-kubus-hd.mp4.asset.json";
import newYearVideo from "@/assets/nempo-slide-29-video-preview.mp4.asset.json";
import newYearVideoHd from "@/assets/nempo-slide-29-video-hd.mp4.asset.json";
import orderBackground from "@/assets/newyear-order-latar.jpg.asset.json";
import orderBalloon from "@/assets/newyear-balon-2027.png.asset.json";
import orderCoffee from "@/assets/newyear-order-kopi.png.asset.json";
import orderDrinks from "@/assets/newyear-order-minuman.png.asset.json";
import orderDisco from "@/assets/newyear-disko.png.asset.json";
import newYearVideoStory from "@/assets/nempo-slide-29-video-hp-story.mp4.asset.json";
import orderVideo from "@/assets/nempo-slide-31-video-preview.mp4.asset.json";
import orderVideoHd from "@/assets/nempo-slide-31-video-hd.mp4.asset.json";
import orderVideoStory from "@/assets/nempo-slide-31-video-story.mp4.asset.json";
import memeAskAsset from "@/assets/nempo-ggs-meme-motor-catok.jpg.asset.json";
import newYearBackground from "@/assets/newyear-neon-fireworks-hd.jpg.asset.json";
import newYearRadjata from "@/assets/newyear-radjata.png.asset.json";
import newYearDuo from "@/assets/newyear-duo.png.asset.json";
import newYearSinger from "@/assets/newyear-singer.png.asset.json";
import newYearMc from "@/assets/newyear-mc.png.asset.json";
import newYearMcBaru from "@/assets/newyear-mc-kacamata.png.asset.json";
import newYearSingerTwo from "@/assets/newyear-singer-two.png.asset.json";
import newYearRadjataLogo from "@/assets/newyear-radjata-wordmark.png.asset.json";
import newYearBanai from "@/assets/newyear-banai.png.asset.json";
import newYearBanaiLogo from "@/assets/newyear-banai-wordmark.png.asset.json";
import newYearAksalLogo from "@/assets/newyear-aksal-wordmark.png.asset.json";
import newYearSaduliTulisan from "@/assets/newyear-saduli-kaligrafi.png.asset.json";
import newYearDityarLogo from "@/assets/newyear-dityar-wordmark.png.asset.json";
import newYearSaduli from "@/assets/newyear-saduli-sembilan.png.asset.json";
import newYearGscLogo from "@/assets/newyear-gsc-logo.jpg.asset.json";
const kopdarBackgroundUrl = "/nempo-kopdar-pastel-bg.jpg";

const TITLE = "Tahun Baruan, Kamu ke Mana? — Nempo.id";
const DESCRIPTION =
  "Feed Nempo.id: New Year di Good Story Cafe bersama RADJATA, Saduli Ragap, DJ dan MC; Nempo Community serta promo GGS Hair Studio.";

export const Route = createFileRoute("/")({
  validateSearch: z.object({ slide: z.number().int().optional() }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FeedPage,
});

/* Shared by the header and footer of every slide. */
const brand = {
  name: "NEMPO.ID",
  partner: "Creative Company",
  whatsapp: "0857 2498 1356",
  whatsappLink: "https://wa.me/6285724981356",
  handle: "@nempo.id",
};

const slide = {
  date: "Kamis, 31 Desember 2026",
  headline: ["Tahun Baruan,", "Kamu ke", "Mana?"],
  ctaTitle: "Tulis nomornya di komentar",
  ctaNote: "Tag temen tahun baruanmu!",
};

const options: { label: string; color: string; icon: LucideIcon }[] = [
  { label: "Bakar-bakaran bareng keluarga", color: "var(--slide-pink)", icon: Flame },
  { label: "Nongkrong bareng temen", color: "var(--slide-yellow)", icon: Coffee },
  { label: "Nonton kembang api", color: "var(--slide-cyan)", icon: Sparkles },
  { label: "Rebahan di rumah aja", color: "var(--slide-violet)", icon: BedDouble },
];

const recruitment = {
  chip: "Pendaftaran Dibuka",
  tag: "Open Recruitment",
  title: "Nempo",
  subtitle: "Community",
  note: "Let's Grow, Create, and Connect Together!",
  joinTag: "Join Our Team!",
  joinText:
    "Nempo Community membuka kesempatan untuk kamu yang ingin berkarya, belajar, dan tumbuh bersama kami!",
  cta: "Daftar Sekarang!",
};

const benefits: { label: string; icon: LucideIcon }[] = [
  { label: "Berkolaborasi dengan Tim Hebat", icon: Users },
  { label: "Mengembangkan Skill & Ide", icon: Lightbulb },
  { label: "Menjadi Bagian dari Komunitas Positif", icon: Star },
  { label: "Berkontribusi Lebih Besar", icon: Rocket },
];

const interestSlide = {
  chip: "Pendaftaran Dibuka",
  tag: "Nempo Community",
  title: "Minat",
  subtitle: "Utama",
  note: "Pilih yang paling kamu banget!",
};

/* Pilihan "Minat Utama" di formulir pendaftaran Nempo Community. */
/* `activity` merangkum contoh kegiatan tiap minat dari nempogarut.com/komunitas. */
const interests: { label: string; icon: LucideIcon; activity: string }[] = [
  {
    label: "Designer",
    icon: Palette,
    activity: "Poster, feed, ilustrasi, dan visual brand & acara",
  },
  {
    label: "Web Developer",
    icon: CodeXml,
    activity: "Website & aplikasi untuk event, UMKM, dan komunitas",
  },
  {
    label: "Content Creator",
    icon: Clapperboard,
    activity: "Ide konten, naskah, dan tampil di depan kamera",
  },
  {
    label: "Videografer dan Fotographer",
    icon: Camera,
    activity: "Dokumentasi acara, foto produk, dan video highlight",
  },
  {
    label: "Marketing",
    icon: Megaphone,
    activity: "Strategi promosi, sosmed, dan kerja sama sponsor",
  },
  {
    label: "Public Relation",
    icon: Handshake,
    activity: "Menjalin hubungan dengan mitra, media, dan komunitas",
  },
  {
    label: "Event Management",
    icon: CalendarDays,
    activity: "Rundown, koordinasi tim, dan panggung acara Nempo",
  },
];

const activitySlide = {
  chip: "Pendaftaran Dibuka",
  tag: "Nempo Community",
  title: "Contoh",
  subtitle: "Kegiatan",
  note: "Belajar langsung dari proyek nyata!",
};

type Point = { title: string; meta?: string; text: string; icon?: LucideIcon };
type PointSlideData = {
  label: string;
  title: string;
  subtitle: string;
  note: string;
  layout: "grid" | "rows" | "compact";
  background: { url: string; alt: string };
  points: Point[];
};

/* Slides 5–7: copied from the Nempo Community recruitment page. */
const pointSlides: PointSlideData[] = [
  {
    label: "Slide 5: Yang kamu dapat",
    title: "Yang Kamu",
    subtitle: "Dapat",
    note: "Kenapa gabung Nempo Community?",
    layout: "grid",
    background: { url: benefitBackgroundAsset.url, alt: "Karakter kartun Indonesia di atas awan: memegang sertifikat dan saling tos di bagian bawah" },
    points: [
      { icon: CalendarDays, title: "Terlibat di event", text: "Jadi bagian tim di acara Nempo Community." },
      { icon: GraduationCap, title: "Belajar langsung", text: "Asah skill kreatif, konten, dan organisasi." },
      { icon: Handshake, title: "Relasi baru", text: "Kenalan dengan kreator se-Jawa Barat." },
      { icon: FolderOpen, title: "Portofolio nyata", text: "Pengalaman yang bisa kamu tunjukkan." },
    ],
  },
  {
    label: "Slide 6: Jenjang karir setelah 6 bulan",
    title: "Jenjang",
    subtitle: "Karir",
    note: "Dinilai dari keaktifan, tanggung jawab, dan kerja sama tim",
    layout: "rows",
    background: { url: careerBackgroundAsset.url, alt: "Karakter kartun Indonesia menaiki tangga awan menuju puncak sambil membawa bendera" },
    points: [
      { title: "Anggota", meta: "Bulan 0–6", text: "Belajar, ikut kegiatan, dan menyelesaikan tugas tim. Sertifikat keaktifan diberikan setelah minimal 6 bulan." },
      { title: "Anggota Aktif", meta: "Setelah 6 bulan", text: "Memimpin tugas kecil, mendampingi anggota baru, dan ikut membawa proyek bersama tim." },
      { title: "Koordinator Divisi atau Wilayah", meta: "12 bulan ke atas", text: "Memimpin satu bidang sesuai minat, atau menggerakkan kegiatan komunitas di wilayahnya." },
      { title: "Core Team", meta: "Anggota terpilih", text: "Menentukan program komunitas, menjadi mentor, dan berpeluang masuk tim kerja Nempo.id Creative Company." },
    ],
  },
  {
    label: "Slide 7: Syarat dan komitmen anggota",
    title: "Syarat &",
    subtitle: "Komitmen",
    note: "Terbuka untuk siswa SMK, mahasiswa, dan fresh graduate",
    layout: "compact",
    background: { url: requirementBackgroundAsset.url, alt: "Karakter kartun Indonesia memegang papan centang dan mengacungkan jempol" },
    points: [
      { title: "", text: "Mampu bekerja sama dalam tim dan saling membantu." },
      { title: "", text: "Bersedia aktif mengikuti kegiatan, diskusi, dan proyek komunitas sesuai kesepakatan tim." },
      { title: "", text: "Bertanggung jawab atas tugas dan menjaga ketepatan waktu." },
      { title: "", text: "Berkomunikasi dengan baik, terbuka terhadap masukan, dan memberi kabar jika berhalangan." },
      { title: "", text: "Menghargai perbedaan, menjaga sopan santun, dan tidak melakukan perundungan atau diskriminasi." },
      { title: "", text: "Mau belajar, berbagi ide, dan mengembangkan kemampuan; tidak harus sudah berpengalaman." },
      { title: "", text: "Menjaga nama baik komunitas, menghargai karya orang lain, dan menjaga informasi pribadi anggota." },
    ],
  },
];

/* Slide 8: penutup — pendaftaran lewat situs resmi Nempo. */
const registration = {
  chip: "Pendaftaran Dibuka",
  tag: "Nempo Community",
  title: "Daftar",
  subtitle: "Sekarang",
  note: "Cuma 3 langkah, kuy!",
  site: "www.nempogarut.com",
  url: "https://www.nempogarut.com/",
  cta: "Daftar Sekarang!",
  steps: [
    { title: "Buka situsnya", text: "Kunjungi www.nempogarut.com di HP atau laptop." },
    { title: "Isi formulirnya", text: "Tulis data diri, asal, hobi, dan minat utamamu." },
    { title: "Pilih wilayah & minat", text: "Bandung, Garut, Tasikmalaya, atau Bogor." },
  ],
};

export const kopdarTimeline = [
  { region: "Garut", week: 1, date: null, cafe: null },
  { region: "Bandung", week: 2, date: null, cafe: null },
  { region: "Tasikmalaya", week: 3, date: null, cafe: null },
  { region: "Bogor", week: 4, date: null, cafe: null },
] satisfies { region: string; week: number; date: string | null; cafe: string | null }[];

const kopdar = {
  chip: "Kopdar Community",
  tag: "Nempo Community",
  title: "Kopdar",
  subtitle: "Wilayah",
  month: "Januari 2027",
  pending: "Konfirmasi",
  note: "Pertemuan terpisah di kafe masing-masing wilayah",
};

/* Slide 10: promo kolaborasi Nempo x GGS x Kalamuda. */
export const ggsPromo = {
  chip: "Promo Spesial",
  tag: "Nempo × GGS × Kalamuda",
  title: "Promo",
  subtitle: "GGS Hair Studio",
  discount: 30,
  until: "31 Desember 2026",
  steps: [
    { title: "Buka situsnya", text: "www.nempogarut.com" },
    { title: "Pilih promo", text: "Banner promo atau menu Promo" },
    { title: "Pilih layanan", text: "Layanan GGS yang kamu mau" },
    { title: "Isi data", text: "Lalu kirimkan ke WhatsApp" },
  ],
};

/* Slides 11-16: daftar treatment GGS per kategori. Nama treatment saja, tanpa harga. */
type TreatmentItem = string | { name: string; detail: string };
type TreatmentGroup = { name: string; note?: string; columns?: 1 | 2; large?: boolean; items: TreatmentItem[] };
type TreatmentSlideData = { title: string; tag: string; /** Text scale so the list fills the card. */ scale: number; groups: TreatmentGroup[] };
const BEAUTY = "GGS Beauty Salon & Spa";
const BARBER = "GGS Barber Hairstudio";
export const ggsTreatments: TreatmentSlideData[] = [
  {
    title: "Nail & Hair",
    scale: 1.08,
    tag: BEAUTY,
    groups: [
      {
        name: "Nail Art & Design",
        items: ["Press On Nail", "Kuku asli polos/glitter", "Kuku asli cat eye", "Kuku asli full cat eye + chrome", "Fake nail", "Motif", "Kuku palsu full cat eye + chrome", "Motif sulit", "Kuku asli kaki", "Tambah aksesoris", "Tambah nail 1 jari", "Remover nail"],
      },
      {
        name: "Haircuts & Styling",
        items: ["Cuci rambut", "Cuci blow", "Cuci catok", "Cuci catok/curly rambut sambung", "Cuci curly", "Curly rambut", "Curly rambut sambung", "Catok rambut pendek", "Catok rambut panjang", "Catok rambut sambung", "Potong rambut", "Potong poni", "Potong cuci catok", "Potong cuci curly", "Potong cuci blow"],
      },
    ],
  },
  {
    title: "Colour & Treatment",
    scale: 1.15,
    tag: BEAUTY,
    groups: [
      {
        name: "Colouring & Keratin",
        note: "Pendek · Sedang · Panjang",
        items: ["Colouring Full Warna No Bleaching", "Colouring Full Warna Bleaching", "Colouring Highlight", "Keratin Treatment", "Keratin Smoothing"],
      },
      {
        name: "Creambath",
        items: ["Creambath cultusia", "Creambath CBD", "Creambath makarizo", "Creambath L’Oréal", "Creambath L’Oréal warna"],
      },
      {
        name: "Hair Treatment",
        items: ["Masker ketombe", "Treatment ketombe", "Treatment kutu anak (1-5 th) + catok", "Treatment kutu dewasa + catok", "Treatment rambut bercabang"],
      },
    ],
  },
  {
    title: "Massage & Body",
    scale: 1.08,
    tag: BEAUTY,
    groups: [
      {
        name: "Massage & Face Treatment",
        items: ["Full body massage 60 menit", "Full body massage 90 menit", "Reflexion 60 menit", "Pijat urut tradisional khusus pria", "Totok wajah + masker 45 menit"],
      },
      { name: "MeniPedi", items: ["MeniPedi", "Menicure", "Pedicure"] },
      {
        name: "Body Treatment",
        items: ["Ratus", "Waxing ketiak", "Masker ketiak", "Waxing tangan", "Waxing kaki", "Waxing tangan + kaki", "Waxing ketiak + tangan + kaki", "Bekam full body", "Bekam punggung", "Bekam tangan", "Bekam kaki", "Lulur scrub badan", "Masker badan", "Lulur + masker"],
      },
    ],
  },
  {
    title: "Paket & Anak",
    scale: 1.3,
    tag: BEAUTY,
    groups: [
      {
        name: "Bundling Package",
        columns: 1,
        items: [
          { name: "Body massage + reflexy", detail: "90 menit" },
          { name: "Body massage + kerok", detail: "90 menit" },
          { name: "Body massage + scrub + masker badan", detail: "120 menit" },
          { name: "Body massage + totok wajah", detail: "90 menit" },
          { name: "Body massage + reflexy + scrub", detail: "120 menit" },
          { name: "Body massage + reflexy + totok wajah", detail: "120 menit" },
          { name: "Body massage + reflexy + kerok", detail: "120 menit" },
          "Body massage + bekam",
        ],
      },
      { name: "Khusus Treatment Anak", items: ["Potong rambut", "Nail art", "Creambath", "Treatment kutu (1-5 tahun)"] },
    ],
  },
  {
    title: "Barber",
    scale: 1.12,
    tag: BARBER,
    groups: [
      { name: "Hair Cut", items: ["Anak & Pelajar", "Dewasa (only cut)", "Botak Licin", "Panjang Gondrong"] },
      {
        name: "Addition",
        items: [
          "Keramas",
          "Potong Kumis",
          "Potong Jenggot",
          { name: "Pijat Kepala", detail: "15 menit" },
          { name: "Masker / Facial & Pijat Muka", detail: "15 menit" },
          { name: "Pijat Kepala Muka Facial Bahu", detail: "30 menit" },
          { name: "Creambath Pijat Kepala Bahu", detail: "30 menit" },
        ],
      },
      {
        name: "Hair Styling",
        items: ["Perming", "Keratin Smoothing", "Colouring No Bleaching", "Colouring Bleaching", "Highlight No Bleaching", "Highlight Bleaching"],
      },
    ],
  },
  {
    title: "Paket Barber",
    scale: 1.3,
    tag: BARBER,
    groups: [
      {
        name: "Paket Ekonomis",
        columns: 1,
        large: true,
        items: [
          { name: "Paket G (Ganteng)", detail: "Potong + Pijat Bahu · 15 menit" },
          { name: "Paket GP (Ganteng Pisan)", detail: "Potong + Pijat Kepala Bahu + Keramas · 15 menit" },
          { name: "Paket GPS (Ganteng Pisan Sob)", detail: "Potong + Creambath Pijat Kepala Bahu + Tonik · 30 menit" },
          { name: "Paket GPSS (Ganteng Pisan Sob Sob)", detail: "Potong + Keramas Tonik + Pijat Kepala Muka + Facial · 30 menit" },
        ],
      },
    ],
  },
];
const TREATMENT_FIRST_SLIDE = 11;

/* Slide 17 (penutup): cara pakai promo, dari www.nempogarut.com/promo-ggs-beauty. */
export const ggsBooking = {
  chip: "Cara Pesan",
  period: "Natal & Tahun Baru · 14 – 31 Desember 2026",
  title: "Promo Nataru GGS",
  discount: 30,
  terms: ["Treatment tertentu", "Wajib reservasi", "Tidak bisa dadakan"],
  code: "GGSXNEMPO",
  site: "www.nempogarut.com/promo-ggs-beauty",
  url: "https://www.nempogarut.com/promo-ggs-beauty",
  steps: [
    { title: "Pilih treatment", text: "Tekan tombol pesan, treatment masuk ke halaman Pesanan." },
    { title: "Isi formulir di Pesanan", text: "Nama, tanggal, dan jam. Kode GGSXNEMPO sudah terisi otomatis." },
    { title: "Kirim ke WhatsApp GGS", text: "Treatment salon ke GGS Beauty, treatment barber ke GGS Barber." },
  ],
  contacts: [
    { name: "GGS Beauty", kind: "Salon & Spa", instagram: "@ggsbeauty.hair.co", whatsapp: "0823-4277-7723" },
    { name: "GGS Barber", kind: "Barber Shop", instagram: "@hairstudio.ggs.grt", whatsapp: "0813-3335-9200" },
  ],
};

/* Slides 18-27 (18 is the Sundanese cover): Christmas meme posters for the GGS campaign. headline is the speech bubble, one entry per line. Prices are the final price after the 30% discount. */
type MemeSlideData = { id: string; tail: "down" | "up"; name: string; image: string; alt: string; headline: string[]; offers: { name: string; price: number }[]; sticker: string; note?: string; collab?: string[]; /** Moving scene shown over the still photo, which stays as its poster and fallback. */ video?: string; /** Finished video with the slide text, offered as a second download. */ videoDownload?: string };

export const ggsMemes: MemeSlideData[] = [
  { id: "sampul", tail: "up", name: "Sampul: Ahir Taun Kudu Seungit", image: memeCoverAsset.url, video: memeCoverSceneAsset.url, videoDownload: memeCoverVideoAsset.url, alt: "Cowok berwajah sama meringis mencium ketiak yang diangkat tinggi di pesta akhir tahun, tamu lain menutup hidung", headline: ["Ahir taun tong", "bau kélék, bau buuk, lur!"], offers: [], sticker: "Mantan sina kaduhung, euy!", note: "Panggih kabogoh, kulawarga, babaturan kudu seungit atuh!", collab: ["Nempo", "GGS", "Kala Muda"] },
  { id: "kado", tail: "up", name: "Kado Akhir Tahun", image: memeGiftAsset.url, alt: "Muncul dari kotak kado Natal berkostum kurcaci hijau sambil pose dua jari", headline: ["Kado akhir tahun:", "glow up di GGS"], offers: [], sticker: "Prikitiww!!" },
  { id: "nail-art", tail: "up", name: "Nail Art & Menipedi", image: memeNailAsset.url, alt: "Pamer kuku nail art Natal dengan topi Santa mungil", headline: ["Kuku siap", "Natalan"], offers: [{ name: "Nail art", price: 35000 }, { name: "Menipedi", price: 84000 }], sticker: "Prikitiww!!" },
  { id: "creambath", tail: "up", name: "Creambath", image: memeCreambathAsset.url, alt: "Creambath dengan krim menumpuk berhias bintang dan bola pohon Natal", headline: ["Kepala", "adem dulu"], offers: [{ name: "Creambath", price: 56000 }], sticker: "Prikitiww!!" },
  { id: "massage", tail: "up", name: "Massage", image: memeMassageAsset.url, alt: "Dipijat di ranjang spa dengan wajah datar, topi dan dasi kupu-kupu Pinokio", headline: ["Pegel setahun,", "ilang"], offers: [{ name: "Massage", price: 63000 }], sticker: "Prikitiww!!" },
  { id: "lulur-masker", tail: "up", name: "Lulur & Masker", image: memeBodyAsset.url, alt: "Menunggu masker badan kering sambil pakai bando rusa", headline: ["Nunggu", "kinclong"], offers: [{ name: "Lulur scrub badan", price: 56000 }, { name: "Masker badan", price: 42000 }, { name: "Lulur + masker", price: 84000 }], sticker: "Prikitiww!!" },
  { id: "waxing", tail: "up", name: "Waxing Ketiak", image: memeWaxingAsset.url, alt: "Kaget sebelum waxing ketiak berkostum malaikat Natal dengan lingkaran emas dan sayap", headline: ["Kagetnya", "sebentar"], offers: [{ name: "Waxing ketiak", price: 35000 }], sticker: "Booking sekarang!" },
  { id: "totok-masker", tail: "up", name: "Totok Wajah + Masker", image: memeTotokAsset.url, alt: "Ditotok wajahnya di ranjang facial dengan topi manusia salju, syal belang dan masker hijau di hidung", headline: ["Dipencet dulu,", "baru glowing"], offers: [{ name: "Totok wajah + masker", price: 45500 }], sticker: "Prikitiww!!" },
  { id: "perming-cowok", tail: "up", name: "Perming Cowok", image: memePermingAsset.url, alt: "Cowok diperming di barbershop dengan rol rambut warna permen Natal dan kalung lampu hias", headline: ["Keriting dulu,", "ganteng kemudian"], offers: [{ name: "Perming cowok", price: 175000 }], sticker: "Prikitiww!!" },
  { id: "keratin-cowok", tail: "up", name: "Keratin Smoothing Cowok", image: memeKeratinAsset.url, alt: "Cowok berambut pendek lurus berkilau sedang dicatok di barbershop sehabis keratin smoothing, berkostum rusa Natal", headline: ["Lurus, lemes,", "anti lepek"], offers: [{ name: "Keratin smoothing cowok", price: 210000 }], sticker: "Prikitiww!!" },
];

/* Slide 28 (ajakan): foto meme dengan pertanyaan di balon ucapan, arahkan ke situs. */
export const ggsAsk = {
  chip: `Promo GGS · Diskon ${ggsBooking.discount}%`,
  image: memeAskAsset.url,
  alt: "Naik motor sambil rambutnya dicatok, pakai baju Pinokio",
  title: ["Kalian mau", "treatment apa?"],
  badge: ["Tulis di", "komentar"],
  sticker: "Prikitiww!!",
  linkLabel: "Bisa cek di website",
  site: "www.nempogarut.com",
  url: "https://www.nempogarut.com/",
};

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path
        d="M3.2 20.8l1.3-4.6a8.6 8.6 0 1 1 3.4 3.3l-4.7 1.3z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.2c-.5 1 .1 2.7 1.6 4.2s3.2 2.1 4.2 1.6l.7-1.1-1.7-1-.8.7c-.7-.3-1.6-1.2-1.9-1.9l.7-.8-1-1.7z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </svg>
  );
}

function SlideBrand() {
  return (
    <div className="feed-brand">
      <img className="feed-logo" src={logoAsset.url} alt="Logo Nempo.id" width={336} height={336} />
      <div className="feed-brand-text">
        <p className="feed-brand-name">{brand.name}</p>
        <p className="feed-brand-partner">{brand.partner}</p>
      </div>
    </div>
  );
}

function SlideHeader({ chip }: { chip: string }) {
  return (
    <header className="feed-header">
      <SlideBrand />
      <p className="feed-chip">{chip}</p>
    </header>
  );
}

function SlideFooter() {
  return (
    <footer className="feed-footer">
      <p className="feed-chip">
        <WhatsAppIcon />
        {brand.whatsapp}
      </p>
      <p className="feed-chip">
        <Instagram aria-hidden />
        <TikTokIcon />
        {brand.handle}
      </p>
    </footer>
  );
}

function HeadlineLines() {
  return slide.headline.map((line) => <span key={line}>{line}</span>);
}

function NewYearSlide() {
  return (
    <article className="feed-frame" aria-label="Slide 1: Tahun Baruan, Kamu ke Mana?">
      <div className="feed-slide">
        <img
          className="feed-bg"
          src={backgroundAsset.url}
          alt="Empat sahabat menonton kembang api dan bulan purnama di atas kota pada malam tahun baru"
          width={1104}
          height={1472}
          fetchPriority="high"
          decoding="async"
        />
        <div className="feed-shade" />

        <SlideHeader chip={slide.date} />

        <h1 className="feed-headline">
          <span className="feed-headline-layer feed-headline-glow" aria-hidden>
            <HeadlineLines />
          </span>
          <span className="feed-headline-layer feed-headline-text">
            <HeadlineLines />
          </span>
        </h1>

        <ol className="feed-options">
          {options.map((option, index) => (
            <li
              key={option.label}
              className="feed-option"
              style={{ "--c": option.color } as CSSProperties}
            >
              <span className="feed-option-number">{index + 1}</span>
              <span className="feed-option-label">{option.label}</span>
              <option.icon aria-hidden />
            </li>
          ))}
        </ol>

        <p className="feed-cta">
          <strong>{slide.ctaTitle}</strong>
          <span>{slide.ctaNote}</span>
        </p>

        <SlideFooter />
      </div>
    </article>
  );
}

function RecruitmentSlide() {
  return (
    <article className="feed-frame" aria-label="Slide 2: Open Recruitment Nempo Community">
      <div className="feed-slide feed-slide--day">
        <img
          className="feed-bg"
          src={communityBackgroundAsset.url}
          alt="Empat anak muda Indonesia bergaya kartun di atas papan permainan pastel bertuliskan Bogor, Bandung, Garut, dan Tasikmalaya"
          width={1104}
          height={1472}
          loading="lazy"
          decoding="async"
        />

        <SlideHeader chip={recruitment.chip} />

        <h2 className="feed-title">
          <span className="feed-title-tag">{recruitment.tag}</span>
          <span className="feed-title-main feed-puffy">{recruitment.title}</span>
          <span className="feed-title-sub feed-puffy">{recruitment.subtitle}</span>
          <span className="feed-title-note">{recruitment.note}</span>
        </h2>

        <div className="feed-join">
          <section className="feed-join-card">
            <p className="feed-join-tag">{recruitment.joinTag}</p>
            <p className="feed-join-text">{recruitment.joinText}</p>
            <ul className="feed-join-list">
              {benefits.map((benefit) => (
                <li key={benefit.label} className="feed-join-item">
                  <benefit.icon aria-hidden />
                  {benefit.label}
                </li>
              ))}
            </ul>
          </section>
          <a className="feed-join-cta" href={registration.url} target="_blank" rel="noreferrer">
            {recruitment.cta}
            <ArrowRight aria-hidden />
          </a>
        </div>

        <SlideFooter />
      </div>
    </article>
  );
}

function InterestSlide() {
  return (
    <article className="feed-frame" aria-label="Slide 3: Minat Utama Nempo Community">
      <div className="feed-slide feed-slide--day">
        <img
          className="feed-bg feed-bg--low"
          src={interestBackgroundAsset.url}
          alt="Empat anak muda Indonesia bergaya kartun di atas awan: menggambar di tablet, merekam video, mengetik di laptop, dan memegang megafon"
          width={1104}
          height={1472}
          loading="lazy"
          decoding="async"
        />

        <SlideHeader chip={interestSlide.chip} />

        <h2 className="feed-title">
          <span className="feed-title-tag">{interestSlide.tag}</span>
          <span className="feed-title-main feed-puffy">{interestSlide.title}</span>
          <span className="feed-title-sub feed-puffy">{interestSlide.subtitle}</span>
          <span className="feed-title-note">{interestSlide.note}</span>
        </h2>

        <ul className="feed-interests">
          {interests.map((interest) => (
            <li key={interest.label} className="feed-interest">
              <interest.icon aria-hidden />
              {interest.label}
            </li>
          ))}
        </ul>

        <SlideFooter />
      </div>
    </article>
  );
}

function ActivitySlide() {
  return (
    <article className="feed-frame" aria-label="Slide 4: Contoh Kegiatan Nempo Community">
      <div className="feed-slide feed-slide--day">
        <img
          className="feed-bg"
          src={activityBackgroundAsset.url}
          alt="Karakter kartun Indonesia di atas awan: menggambar di tablet dan merekam video"
          width={1104}
          height={1472}
          loading="lazy"
          decoding="async"
        />

        <SlideHeader chip={activitySlide.chip} />

        <h2 className="feed-title">
          <span className="feed-title-tag">{activitySlide.tag}</span>
          <span className="feed-title-main feed-puffy">{activitySlide.title}</span>
          <span className="feed-title-sub feed-puffy">{activitySlide.subtitle}</span>
          <span className="feed-title-note">{activitySlide.note}</span>
        </h2>

        <ul className="feed-activities">
          {interests.map((interest) => (
            <li key={interest.label} className="feed-activity">
              <span className="feed-activity-icon">
                <interest.icon aria-hidden />
              </span>
              <span className="feed-activity-text">
                <strong>{interest.label}</strong>
                <span>{interest.activity}</span>
              </span>
            </li>
          ))}
        </ul>

        <SlideFooter />
      </div>
    </article>
  );
}

function PointSlide({ slide }: { slide: PointSlideData }) {
  return (
    <article className="feed-frame" aria-label={slide.label}>
      <div className="feed-slide feed-slide--day">
        <img
          className="feed-bg"
          src={slide.background.url}
          alt={slide.background.alt}
          width={1104}
          height={1472}
          loading="lazy"
          decoding="async"
        />

        <SlideHeader chip={activitySlide.chip} />

        <h2 className="feed-title">
          <span className="feed-title-tag">{activitySlide.tag}</span>
          <span className="feed-title-main feed-puffy">{slide.title}</span>
          <span className="feed-title-sub feed-puffy">{slide.subtitle}</span>
          <span className="feed-title-note">{slide.note}</span>
        </h2>

        <ol className={`feed-points feed-points--${slide.layout}`}>
          {slide.points.map((point, index) => {
            const Icon = point.icon ?? (slide.layout === "compact" ? CircleCheck : undefined);
            return (
              <li key={point.text} className="feed-point">
                <span className="feed-point-badge">
                  {Icon ? <Icon aria-hidden /> : index + 1}
                </span>
                <span className="feed-point-text">
                  {point.title ? <strong>{point.title}</strong> : null}
                  {point.meta ? <em>{point.meta}</em> : null}
                  <span>{point.text}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <SlideFooter />
      </div>
    </article>
  );
}

function RegistrationSlide() {
  return (
    <article className="feed-frame" aria-label="Slide 8: Pendaftaran Nempo Community">
      <div className="feed-slide feed-slide--day feed-slide--registration">
        <img
          className="feed-registration-art"
          src={registrationBackgroundAsset.url}
          alt="Langit pastel berawan dengan empat anak muda Indonesia bergaya kartun duduk dan melambaikan tangan di bagian bawah"
          width={1104}
          height={1472}
          loading="lazy"
          decoding="async"
        />

        <SlideHeader chip={registration.chip} />

        <h2 className="feed-title">
          <span className="feed-title-tag">{registration.tag}</span>
          <span className="feed-title-main feed-puffy">{registration.title}</span>
          <span className="feed-title-sub feed-puffy">{registration.subtitle}</span>
          <span className="feed-title-note">{registration.note}</span>
        </h2>

        <ol className="feed-points feed-points--rows feed-registration-steps">
          {registration.steps.map((step, index) => (
            <li key={step.title} className="feed-point">
              <span className="feed-point-badge">{index + 1}</span>
              <span className="feed-point-text">
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="feed-register">
          <p className="feed-register-site">
            <Globe aria-hidden />
            {registration.site}
          </p>
          <a className="feed-register-cta" href={registration.url} target="_blank" rel="noreferrer">
            {registration.cta}
            <ArrowRight aria-hidden />
          </a>
        </div>

        <SlideFooter />
      </div>
    </article>
  );
}

function KopdarSlide() {
  return (
    <article className="feed-frame" aria-label="Slide 9: Kopdar Wilayah Januari 2027">
      <div className="feed-slide feed-slide--day feed-slide--kopdar">
        <img className="feed-bg feed-kopdar-art" src={kopdarBackgroundUrl}
          alt="Tim kartun anak muda Indonesia berkumpul dengan mobil biru di depan kafe"
          width={1086} height={1448} fetchPriority="high" decoding="async" />
        <SlideHeader chip={kopdar.chip} />
        <h2 className="feed-title feed-kopdar-title">
          <span className="feed-title-tag">{kopdar.tag}</span>
          <span className="feed-title-main feed-puffy">{kopdar.title}</span>
          <span className="feed-title-sub feed-puffy">{kopdar.subtitle}</span>
          <span className="feed-kopdar-month">{kopdar.month}</span>
        </h2>
        <ol className="feed-kopdar-timeline">
          {kopdarTimeline.map((event) => (
            <li className="feed-kopdar-event" key={event.region}>
              <span className="feed-kopdar-week"><small>MINGGU</small><strong>{event.week}</strong></span>
              <div className="feed-kopdar-detail">
                <strong>{event.region}</strong>
                <span><CalendarDays aria-hidden />Tanggal: {event.date ?? kopdar.pending}</span>
                <span><Coffee aria-hidden />Kafe: {event.cafe ?? kopdar.pending}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className="feed-kopdar-note">{kopdar.note}</p>
        <SlideFooter />
      </div>
    </article>
  );
}

function PromoSlide() {
  return (
    <article className="feed-frame" aria-label="Slide 10: Promo GGS Hair Studio">
      <div className="feed-slide feed-slide--promo">
        <img className="feed-promo-art" src={promoBackgroundAsset.url}
          alt="Cowok dan cewek muda Indonesia naik kereta salju merah berisi alat salon"
          width={2208} height={2944} fetchPriority="high" decoding="async" />
        <SlideHeader chip={ggsPromo.chip} />
        <div className="feed-promo-copy">
          <h2 className="feed-promo-heading">
            <span className="feed-promo-tag">{ggsPromo.tag}</span>
            <span className="feed-promo-main feed-puffy">{ggsPromo.title}</span>
            <span className="feed-promo-sub feed-puffy">{ggsPromo.subtitle}</span>
          </h2>
          <p className="feed-promo-until">Berlaku sampai {ggsPromo.until}</p>
        </div>
        <p className="feed-promo-deal">
          <small>Diskon</small>
          <strong>{ggsPromo.discount}%</strong>
        </p>
        <ol className="feed-promo-steps">
          {ggsPromo.steps.map((step, index) => (
            <li className="feed-promo-step" key={step.title}>
              <span className="feed-promo-step-number">{index + 1}</span>
              <span className="feed-promo-step-text">
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <SlideFooter />
      </div>
    </article>
  );
}

function TreatmentSlide({ slide, number }: { slide: TreatmentSlideData; number: number }) {
  return (
    <article className="feed-frame" aria-label={`Slide ${number}: Treatment GGS ${slide.title}`}>
      <div className="feed-slide feed-slide--promo">
        <img className="feed-promo-menu-art" src={promoBackgroundAsset.url} alt="" width={2208} height={2944} decoding="async" />
        <SlideHeader chip="Daftar Treatment" />
        <div className="feed-promo-menu-copy">
          <span className="feed-promo-tag">{slide.tag}</span>
          <h2 className="feed-promo-menu-title feed-puffy">{slide.title}</h2>
        </div>
        <div className="feed-promo-menu-card" style={{ "--m": slide.scale } as CSSProperties}>
          {slide.groups.map((group) => (
            <section className="feed-promo-menu-group" data-large={group.large ? "" : undefined} key={group.name}>
              <h3>
                {group.name}
                {group.note && <small>{group.note}</small>}
              </h3>
              <ul data-columns={group.columns ?? 2}>
                {group.items.map((item) => {
                  const name = typeof item === "string" ? item : item.name;
                  return (
                    <li key={name}>
                      {name}
                      {typeof item !== "string" && <small>{item.detail}</small>}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <SlideFooter />
      </div>
    </article>
  );
}

function BookingSlide({ number }: { number: number }) {
  return (
    <article className="feed-frame" aria-label={`Slide ${number}: Cara pakai promo GGS`}>
      <div className="feed-slide feed-slide--promo">
        <img className="feed-promo-menu-art" src={promoBackgroundAsset.url} alt="" width={2208} height={2944} decoding="async" />
        <SlideHeader chip={ggsBooking.chip} />
        <div className="feed-promo-menu-copy">
          <span className="feed-promo-tag">{ggsBooking.period}</span>
          <h2 className="feed-promo-menu-title feed-puffy">{ggsBooking.title}</h2>
        </div>
        <div className="feed-promo-menu-card feed-promo-book">
          <div className="feed-promo-book-deal">
            <p className="feed-promo-book-off">
              <small>Diskon</small>
              <strong>{ggsBooking.discount}%</strong>
            </p>
            <ul className="feed-promo-book-terms">
              {ggsBooking.terms.map((term) => <li key={term}>{term}</li>)}
            </ul>
            <p className="feed-promo-book-code">
              <small>Kode promo</small>
              <strong>{ggsBooking.code}</strong>
            </p>
          </div>
          <div className="feed-promo-book-guide">
            <ol className="feed-promo-book-steps">
              {ggsBooking.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="feed-promo-step-number">{index + 1}</span>
                  <span className="feed-promo-step-text">
                    <strong>{step.title}</strong>
                    <span>{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <figure className="feed-promo-book-shot">
              <img src={promoPageAsset.url} alt="Tampilan halaman Promo Nataru GGS di nempogarut.com" width={1334} height={1407} decoding="async" />
            </figure>
          </div>
          <a className="feed-promo-book-link" href={ggsBooking.url} target="_blank" rel="noreferrer">
            <small>Pesan di</small>
            {ggsBooking.site}
          </a>
          <ul className="feed-promo-book-contacts">
            {ggsBooking.contacts.map((contact) => (
              <li key={contact.name}>
                <strong>{contact.name} <small>{contact.kind}</small></strong>
                <span>{contact.instagram}</span>
                <span>WA {contact.whatsapp}</span>
              </li>
            ))}
          </ul>
        </div>
        <SlideFooter />
      </div>
    </article>
  );
}

function MemeSlide({ slide, number }: { slide: MemeSlideData; number: number }) {
  const only = slide.offers.length === 1 ? slide.offers[0] : undefined;
  return (
    <article className="feed-frame" aria-label={`Slide ${number}: Meme promo GGS, ${slide.name}`}>
      <div className="feed-slide feed-meme" data-meme={slide.id}>
        {slide.video ? (
          <video className="feed-meme-art" poster={slide.image} aria-label={slide.alt} width={1104} height={1472} autoPlay muted loop playsInline preload="auto">
            <source src={slide.video} type="video/mp4" />
            <img src={slide.image} alt={slide.alt} width={1104} height={1472} />
          </video>
        ) : (
          <img className="feed-meme-art" src={slide.image} alt={slide.alt} width={1104} height={1472} fetchPriority="high" />
        )}
        <img className="feed-meme-band" data-edge="top" src={promoBackgroundAsset.url} alt="" width={2208} height={2944} decoding="async" />
        <SlideHeader chip={`Promo GGS · Diskon ${ggsBooking.discount}%`} />
        {slide.collab ? (
          <p className="feed-meme-collab" aria-label={slide.collab.join(" x ")}>
            {slide.collab.map((partner, index) => <span key={partner}>{index > 0 ? <i aria-hidden="true">x</i> : null}{partner}</span>)}
          </p>
        ) : null}
        <p className="feed-meme-bubble" data-tail={slide.tail}>{slide.headline.map((line) => <span key={line}>{line}</span>)}</p>
        <div className="feed-meme-price" data-offers={slide.offers.length}>
          {only ? (
            <p className="feed-meme-solo"><small>{only.name}</small> <strong>{(only.price / 1000).toLocaleString("id-ID")} <em>ribu</em></strong></p>
          ) : slide.offers.length === 0 ? (
            <p className="feed-meme-solo"><small>Diskon</small> <strong>{ggsBooking.discount}%</strong></p>
          ) : (
            <ul className="feed-meme-rows">
              {slide.offers.map((offer) => (
                <li key={offer.name}>
                  <span>{offer.name}</span>
                  <strong>{offer.price / 1000} ribu</strong>
                </li>
              ))}
            </ul>
          )}
          <p className="feed-meme-sticker">{slide.sticker}</p>
        </div>
        <p className="feed-meme-note">{slide.note ?? `Sudah diskon ${ggsBooking.discount}% · Kode ${ggsBooking.code} · s.d. ${ggsPromo.until}`}</p>
        <SlideFooter />
      </div>
    </article>
  );
}

function AskSlide({ number }: { number: number }) {
  return (
    <article className="feed-frame" aria-label={`Slide ${number}: ${ggsAsk.title.join(" ")}`}>
      <div className="feed-slide feed-meme" data-meme="ask">
        <img className="feed-meme-art" src={ggsAsk.image} alt={ggsAsk.alt} width={1104} height={1472} fetchPriority="high" />
        <img className="feed-meme-band" data-edge="top" src={promoBackgroundAsset.url} alt="" width={2208} height={2944} decoding="async" />
        <SlideHeader chip={ggsAsk.chip} />
        <p className="feed-meme-bubble" data-tail="up">{ggsAsk.title.map((line) => <span key={line}>{line}</span>)}</p>
        <div className="feed-meme-price">
          <p className="feed-meme-solo feed-meme-badge"><small>{ggsAsk.badge[0]}</small> <strong>{ggsAsk.badge[1]}</strong></p>
          <p className="feed-meme-sticker">{ggsAsk.sticker}</p>
        </div>
        <p className="feed-meme-note feed-meme-link">{ggsAsk.linkLabel} <b>{ggsAsk.site}</b></p>
        <SlideFooter />
      </div>
    </article>
  );
}

const MEME_FIRST_SLIDE = TREATMENT_FIRST_SLIDE + ggsTreatments.length + 1;

const newYearEvent = {
  title: "New Year",
  subtitle: "Celebration",
  year: "2027",
  dj: "DJ Dityar",
  mc: "MC Aksal",
  group: "Saduli Ragap",
  band: "Radjata",
  guest: "Banai",
  date: "31 Desember 2026",
  venue: "Good Story Cafe",
  address: "Jl. Sudirman Copong No. 11 · Garut",
  contact: "08211612930",
  closing: ["Satu malam,", "sejuta cerita"],
  organizer: "nempo.id",
  minOrder: "Rp100.000",
  minOrderUnit: "per orang",
};

/** Talent schedule for the New Year night, in running order; `highlight` marks the headline act. */
export const newYearRundown: { start: string; end: string; name: string; note: string; highlight?: true; pause?: true }[] = [
  { start: "18.10", end: "19.20", name: "Bajidor", note: `${newYearEvent.group} membuka malam pesta`, highlight: true },
  { start: "19.20", end: "19.30", name: "Jeda Salat Isya", note: "Rehat sejenak", pause: true },
  { start: "19.30", end: "20.00", name: "Bajidor", note: "Sesi kedua, panggung makin panas", highlight: true },
  { start: "20.00", end: "20.30", name: `DJ ${newYearEvent.guest}`, note: "Set pembuka lantai dansa" },
  { start: "20.30", end: "21.30", name: newYearEvent.band, note: "Live music sesi pertama" },
  { start: "21.30", end: "22.00", name: `DJ ${newYearEvent.guest}`, note: "Set kedua, tempo naik" },
  { start: "22.00", end: "23.00", name: newYearEvent.band, note: "Live music sesi kedua" },
  { start: "23.00", end: "Selesai", name: newYearEvent.dj, note: "Pesta puncak menyambut 2027" },
];

/** Animated version of a slide, laid over the still so reduced motion and failed playback keep the design. */
function SlideVideo({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const start = async () => {
      const element = video.current;
      if (!element || getComputedStyle(element).display === "none") return;
      // Server-rendered markup has no muted attribute, so phones may refuse the first autoplay.
      element.muted = true;
      try { await element.play(); } catch { /* The still slide stays visible underneath. */ }
    };
    void start();
  }, []);
  return <video ref={video} className="feed-celebration-video" src={src} width={1080} height={1440} autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />;
}

function CelebrationSlide({ number }: { number: number }) {
  const e = newYearEvent;
  return (
    <article className="feed-frame" aria-label={`Slide ${number}: New Year GSC bersama RADJATA dan Saduli Ragap`}>
      <div className="feed-slide feed-celebration">
        <img className="feed-bg" src={newYearBackground.url} alt="" width={2592} height={3456} fetchPriority="high" />
        <header className="feed-celebration-header">
          <SlideBrand />
          <img className="feed-celebration-gsc" src={newYearGscLogo.url} alt="Good Story Cafe" width={100} height={100} />
        </header>
        <div className="feed-celebration-heading"><h2>{e.title}</h2><p>{e.subtitle} <strong>{e.year}</strong></p></div>
        <div className="feed-celebration-cast">
          <img className="feed-celebration-banai" src={newYearBanai.url} alt="Banai berjaket hitam dengan kacamata di atas kepala" width={1086} height={1269} />
          <img className="feed-celebration-mc" src={newYearMcBaru.url} alt="MC berkaus hitam dan berkacamata" width={638} height={1445} />
          <img className="feed-celebration-dj" src={newYearRadjata.url} alt="DJ Dityar memakai jaket hitam dan kacamata" width={516} height={1055} />
          <img className="feed-celebration-group" src={newYearSaduli.url} alt="Sembilan pengisi Saduli Ragap: lima penari berkebaya di depan dan empat pemain berbatik di belakang" width={1200} height={1193} />
          <img className="feed-celebration-suit" src={newYearMc.url} alt="Anggota tim Radjata mengenakan setelan krem" width={552} height={1559} />
          <img className="feed-celebration-duo" src={newYearDuo.url} alt="Dua anggota tim Radjata dengan setelan hitam" width={798} height={959} />
          <img className="feed-celebration-singer" src={newYearSinger.url} alt="Penyanyi tim Radjata duduk di stool" width={663} height={1193} />
          <img className="feed-celebration-singer-two" src={newYearSingerTwo.url} alt="Penyanyi tim Radjata duduk menyamping di stool" width={535} height={1010} />
        </div>
        <ul className="feed-celebration-names" aria-label="Pengisi acara">
          <li><img src={newYearAksalLogo.url} alt={e.mc} width={900} height={399} /></li>
          <li><img src={newYearSaduliTulisan.url} alt={e.group} width={1000} height={285} /></li>
          <li><img src={newYearBanaiLogo.url} alt={e.guest} width={922} height={325} /></li>
          <li><img src={newYearRadjataLogo.url} alt={e.band} width={814} height={123} /></li>
          <li><img src={newYearDityarLogo.url} alt={e.dj} width={900} height={410} /></li>
        </ul>
        <p className="feed-celebration-tagline"><span>One Night</span><b>{e.title} {e.year}</b><span>A New Chapter</span></p>
        <ul className="feed-celebration-perks"><li>Live Performance</li><li>Bajidoran</li><li>DJ Set</li></ul>
        <footer className="feed-celebration-footer"><div className="feed-celebration-plate"><b>@ {e.venue}</b><p>{e.address}</p></div><div className="feed-celebration-contact"><small>Info & reservasi</small><strong>{e.contact}</strong></div></footer>
        <div className="feed-celebration-closing"><time className="feed-celebration-plate" dateTime="2026-12-31">{e.date}</time><p>{e.closing[0]} {e.closing[1]}</p><small>Organized by <b>{e.organizer}</b></small></div>
        <SlideVideo src={newYearVideo.url} />
      </div>
    </article>
  );
}


function LocationSlide({ number }: { number: number }) {
  const e = newYearEvent;
  return (
    <article className="feed-frame" aria-label={`Slide ${number}: Lokasi ${e.venue}`}>
      <div className="feed-slide feed-celebration feed-location">
        <img className="feed-bg" src={gscHall.url} alt="Ruang dalam Good Story Cafe dengan atap melengkung dan tanaman rambat" width={1280} height={1707} fetchPriority="high" />
        <header className="feed-celebration-header">
          <SlideBrand />
          <img className="feed-celebration-gsc" src={newYearGscLogo.url} alt="Good Story Cafe" width={100} height={100} />
        </header>
        <img className="feed-location-cube" src={gscCube.url} alt="Foto ruang dalam Good Story Cafe tersusun di sisi kubus rubik" width={1601} height={1601} />
        <div className="feed-location-info">
          <time className="feed-celebration-plate" dateTime="2026-12-31">{e.date}</time>
          <div className="feed-celebration-plate"><b>@ {e.venue}</b><p>{e.address}</p></div>
        </div>
        <p className="feed-location-contact">Info & reservasi <strong>{e.contact}</strong></p>
        <SlideVideo src={locationVideo.url} />
      </div>
    </article>
  );
}

function MinOrderSlide({ number }: { number: number }) {
  const e = newYearEvent;
  return (
    <article className="feed-frame" aria-label={`Slide ${number}: Minimal order ${e.minOrder} ${e.minOrderUnit} di malam New Year`}>
      <div className="feed-slide feed-celebration feed-location feed-order">
        <img className="feed-bg" src={orderBackground.url} alt="" width={2160} height={2880} fetchPriority="high" />
        <header className="feed-celebration-header">
          <SlideBrand />
          <img className="feed-celebration-gsc" src={newYearGscLogo.url} alt="Good Story Cafe" width={100} height={100} />
        </header>
        <img className="feed-order-disco" src={orderDisco.url} alt="" width={1024} height={1024} />
        <img className="feed-order-disco feed-order-disco-right" src={orderDisco.url} alt="" width={1024} height={1024} />
        <img className="feed-order-balloon" src={orderBalloon.url} alt={`Balon emas ${e.year}`} width={1536} height={640} />
        <section className="feed-order-card" aria-label="Minimal order">
          <small>{e.title} {e.subtitle} {e.year}</small>
          <h2>Minimal Order</h2>
          <strong>{e.minOrder}</strong>
          <span>{e.minOrderUnit}</span>
          <p>Berlaku malam ini<br /> di {e.venue}</p>
        </section>
        <p className="feed-order-label">Info hari ini</p>
        <img className="feed-order-prop" src={orderCoffee.url} alt="" width={1024} height={1024} />
        <img className="feed-order-prop feed-order-prop-right" src={orderDrinks.url} alt="" width={1024} height={1024} />
        <div className="feed-location-info">
          <time className="feed-celebration-plate" dateTime="2026-12-31">{e.date}</time>
          <div className="feed-celebration-plate"><b>@ {e.venue}</b><p>{e.address}</p></div>
        </div>
        <p className="feed-location-contact">Info & reservasi <strong>{e.contact}</strong></p>
        <SlideVideo src={orderVideo.url} />
      </div>
    </article>
  );
}

function RundownSlide({ number }: { number: number }) {
  const e = newYearEvent;
  return (
    <article className="feed-frame" aria-label={`Slide ${number}: Rundown ${e.title} ${e.subtitle} ${e.date}`}>
      <div className="feed-slide feed-celebration feed-location feed-order feed-rundown">
        <img className="feed-bg" src={orderBackground.url} alt="" width={2160} height={2880} fetchPriority="high" />
        <header className="feed-celebration-header">
          <SlideBrand />
          <img className="feed-celebration-gsc" src={newYearGscLogo.url} alt="Good Story Cafe" width={100} height={100} />
        </header>
        <div className="feed-rundown-title">
          <small>{e.title} {e.subtitle} {e.year}</small>
          <h2>Rundown <b>Malam Ini</b></h2>
        </div>
        <ol className="feed-rundown-list" aria-label="Rundown acara">
          {newYearRundown.map((item) => (
            <li key={item.start} className={item.highlight ? "feed-rundown-star" : item.pause ? "feed-rundown-pause" : undefined}>
              <time>{item.start} <i>–</i> {item.end}</time>
              <div>
                <b>{item.name}</b>
                <span>{item.note}</span>
              </div>
              {item.highlight ? <em>★ Sorotan Utama</em> : null}
            </li>
          ))}
        </ol>
        <div className="feed-location-info">
          <time className="feed-celebration-plate" dateTime="2026-12-31">{e.date}</time>
          <div className="feed-celebration-plate"><b>@ {e.venue}</b><p>{e.address}</p></div>
        </div>
        <p className="feed-location-contact">Info & reservasi <strong>{e.contact}</strong></p>
      </div>
    </article>
  );
}

const deck: { title: string; content: ReactNode; video?: string; /** 9:16 cut of the video for stories. */ story?: string }[] = [
  { title: "Tahun Baruan, Kamu ke Mana?", content: <NewYearSlide /> },
  { title: "Open Recruitment", content: <RecruitmentSlide /> },
  { title: "Minat Utama", content: <InterestSlide /> },
  { title: "Contoh Kegiatan", content: <ActivitySlide /> },
  ...pointSlides.map((slide) => ({ title: `${slide.title} ${slide.subtitle}`, content: <PointSlide slide={slide} /> })),
  { title: "Pendaftaran", content: <RegistrationSlide /> },
  { title: "Kopdar Wilayah Januari 2027", content: <KopdarSlide /> },
  { title: "Promo GGS Hair Studio", content: <PromoSlide /> },
  ...ggsTreatments.map((slide, index) => ({
    title: `Treatment GGS: ${slide.title}`,
    content: <TreatmentSlide slide={slide} number={TREATMENT_FIRST_SLIDE + index} />,
  })),
  { title: "Cara Pakai Promo GGS", content: <BookingSlide number={TREATMENT_FIRST_SLIDE + ggsTreatments.length} /> },
  ...ggsMemes.map((slide, index) => ({
    title: `Meme GGS: ${slide.name}`,
    content: <MemeSlide slide={slide} number={MEME_FIRST_SLIDE + index} />,
    video: slide.videoDownload,
  })),
  { title: "Kalian Mau Treatment Apa?", content: <AskSlide number={MEME_FIRST_SLIDE + ggsMemes.length} /> },
  { title: "New Year Celebration · GSC", content: <CelebrationSlide number={MEME_FIRST_SLIDE + ggsMemes.length + 1} />, video: newYearVideoHd.url, story: newYearVideoStory.url },
  { title: "Lokasi Good Story Cafe", content: <LocationSlide number={MEME_FIRST_SLIDE + ggsMemes.length + 2} />, video: locationVideoHd.url },
  { title: "Minimal Order New Year", content: <MinOrderSlide number={MEME_FIRST_SLIDE + ggsMemes.length + 3} />, video: orderVideoHd.url, story: orderVideoStory.url },
  { title: "Rundown New Year", content: <RundownSlide number={MEME_FIRST_SLIDE + ggsMemes.length + 4} /> },
];

function FeedPage() {
  const { slide = 1 } = Route.useSearch();
  const navigate = Route.useNavigate();
  return <Index selectedSlide={slide} onSelect={(next) => { void navigate({ search: { slide: next }, replace: true }); }} />;
}

export function Index({ selectedSlide = 1, onSelect }: { selectedSlide?: number; onSelect?: (slide: number) => void }) {
  const current = Math.max(1, Math.min(deck.length, selectedSlide));
  const touch = useRef<{ x: number; y: number } | null>(null);
  const stage = useRef<HTMLElement | null>(null);
  const [image, setImage] = useState<{ slide: number; blob: Blob } | null>(null);
  useEffect(() => {
    let alive = true;
    setImage(null);
    fetch(slideImageUrl(current)).then((res) => { if (!res.ok) throw new Error(String(res.status)); return res.blob(); }).then((blob) => { if (alive) setImage({ slide: current, blob }); }).catch(() => undefined);
    return () => { alive = false; };
  }, [current]);
  const ready = image?.slide === current;
  const videoUrl = deck[current - 1]?.video;
  const storyUrl = deck[current - 1]?.story;
  const [saveUrl, setSaveUrl] = useState<string | null>(null);
    return (
    <main className="feed-viewer">
      <nav className="feed-picker" aria-label="Navigasi slide">
        <label htmlFor="slide-picker">Pilih slide</label>
        <select id="slide-picker" value={current} onChange={(event) => onSelect?.(Number(event.target.value))}>
          {deck.map((item, index) => <option key={item.title} value={index + 1}>{index + 1}. {item.title}</option>)}
        </select>
        <span>{current} / {deck.length}</span>
        <button type="button" className="feed-download" disabled={!ready} onClick={() => {
          if (!image) return;
          void deliverFile(image.blob, `nempo-slide-${current}.jpg`).then((result) => {
            if (result === "preview") setSaveUrl(slideImageUrl(current));
          });
        }}>{ready ? "Download" : "Menyiapkan…"}</button>
        {videoUrl ? <a className="feed-download" href={videoUrl} download={`nempo-slide-${current}.mp4`}>Download video</a> : null}
        {storyUrl ? <a className="feed-download" href={storyUrl} download={`nempo-slide-${current}-story.mp4`}>Video story</a> : null}
      </nav>
      <section ref={stage} className="feed-stage" onTouchStart={(event) => {
        const start = event.touches[0];
        touch.current = start ? { x: start.clientX, y: start.clientY } : null;
      }} onTouchEnd={(event) => {
        const start = touch.current;
        const end = event.changedTouches[0];
        touch.current = null;
        if (!start || !end) return;
        const dx = end.clientX - start.x;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - start.y)) {
          onSelect?.(Math.max(1, Math.min(deck.length, current + (dx < 0 ? 1 : -1))));
        }
      }}>
        {deck[current - 1]?.content}
      </section>
      {saveUrl && (
        <div className="feed-save" role="dialog" aria-label="Simpan gambar">
          <p>Tekan lama gambar lalu pilih “Simpan ke Foto”. Di komputer: klik kanan → “Simpan Gambar”.</p>
          <img src={saveUrl} alt={`Slide ${current} Nempo`} />
          <button type="button" className="feed-download" onClick={() => setSaveUrl(null)}>Tutup</button>
        </div>
      )}
    </main>
  );
}
