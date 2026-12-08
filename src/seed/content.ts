/* Sample bilingual content. Everything here is placeholder copy — replace it in the admin panel. */
import type { ProductIcon } from '../lib/productIcons'
import { rt } from './richtext'

type L<T> = { id: T; en: T }

export const categories: (L<{ name: string; description: string }> & { slug: string; icon: string })[] = [
  {
    slug: 'racking-gudang',
    icon: 'racking',
    id: { name: 'Racking Gudang', description: 'Pallet racking & longspan untuk gudang, pusat distribusi, dan pabrik.' },
    en: { name: 'Warehouse Racking', description: 'Pallet racking & longspan systems for warehouses, DCs and factories.' },
  },
  {
    slug: 'rak-serbaguna',
    icon: 'shelving',
    id: { name: 'Rak Serbaguna', description: 'Rak boltless & rak display untuk toko, arsip, dan stok barang.' },
    en: { name: 'Shelving', description: 'Boltless and display shelving for shops, archives and stockrooms.' },
  },
  {
    slug: 'loker',
    icon: 'locker',
    id: { name: 'Loker', description: 'Loker karyawan, sekolah, gym, dan fasilitas umum.' },
    en: { name: 'Lockers', description: 'Lockers for staff rooms, schools, gyms and public facilities.' },
  },
  {
    slug: 'meja-kerja',
    icon: 'workbench',
    id: { name: 'Meja Kerja', description: 'Workbench heavy duty untuk bengkel, workshop, dan lini produksi.' },
    en: { name: 'Workbenches', description: 'Heavy-duty workbenches for workshops and production lines.' },
  },
  {
    slug: 'lemari-kabinet',
    icon: 'cabinet',
    id: { name: 'Lemari & Kabinet', description: 'Lemari arsip, filing cabinet, dan tool cabinet.' },
    en: { name: 'Cabinets', description: 'Filing, storage and tool cabinets.' },
  },
  {
    slug: 'troli',
    icon: 'trolley',
    id: { name: 'Troli & Material Handling', description: 'Troli platform, troli rak, dan alat angkut barang.' },
    en: { name: 'Trolleys & Handling', description: 'Platform trolleys, shelf carts and material-handling equipment.' },
  },
  {
    slug: 'fabrikasi-custom',
    icon: 'custom',
    id: { name: 'Fabrikasi Custom', description: 'Desain dan produksi sesuai gambar kerja atau kebutuhan Anda.' },
    en: { name: 'Custom Fabrication', description: 'Designed and built to your drawings or requirements.' },
  },
]

type ProductText = {
  name: string
  summary: string
  minOrder: string
  features: { text: string }[]
  specs: { label: string; value: string }[]
  description: ReturnType<typeof rt>
}

const S = {
  id: { material: 'Material', finish: 'Finishing', size: 'Dimensi', load: 'Kapasitas beban', thick: 'Ketebalan', color: 'Warna' },
  en: { material: 'Material', finish: 'Finish', size: 'Dimensions', load: 'Load capacity', thick: 'Thickness', color: 'Colour' },
}

export const products: (L<ProductText> & {
  slug: string
  category: string
  icon?: ProductIcon
  featured?: boolean
  segments: ('enterprise' | 'sme')[]
})[] = [
  {
    slug: 'selective-pallet-racking',
    category: 'racking-gudang',
    segments: ['enterprise'],
    id: {
      name: 'Selective Pallet Racking',
      summary: 'Sistem racking paling fleksibel untuk gudang dengan akses langsung ke setiap palet.',
      minOrder: '1 bay',
      features: [
        { text: 'Akses 100% ke setiap palet' },
        { text: 'Tinggi hingga 12 meter' },
        { text: 'Beam dapat disetel tiap 75 mm' },
        { text: 'Termasuk safety pin & column guard' },
      ],
      specs: [
        { label: S.id.material, value: 'Baja high-tensile SS400' },
        { label: S.id.load, value: 'Hingga 3.000 kg / level' },
        { label: S.id.size, value: 'Custom (tinggi s.d. 12 m)' },
        { label: S.id.finish, value: 'Powder coating elektrostatis' },
        { label: S.id.color, value: 'Upright biru, beam oranye (atau custom)' },
      ],
      description: rt(
        { p: 'Selective pallet racking adalah solusi penyimpanan paling populer untuk gudang karena setiap palet dapat diakses langsung oleh forklift tanpa memindahkan palet lain.' },
        { p: 'Tim kami melakukan survei lokasi, menghitung beban, membuat layout gudang, hingga instalasi dan inspeksi akhir.' },
      ),
    },
    en: {
      name: 'Selective Pallet Racking',
      summary: 'The most flexible racking system, giving direct access to every pallet in your warehouse.',
      minOrder: '1 bay',
      features: [
        { text: '100% direct access to every pallet' },
        { text: 'Heights up to 12 metres' },
        { text: 'Beams adjustable every 75 mm' },
        { text: 'Safety pins & column guards included' },
      ],
      specs: [
        { label: S.en.material, value: 'SS400 high-tensile steel' },
        { label: S.en.load, value: 'Up to 3,000 kg / level' },
        { label: S.en.size, value: 'Custom (up to 12 m high)' },
        { label: S.en.finish, value: 'Electrostatic powder coating' },
        { label: S.en.color, value: 'Blue uprights, orange beams (or custom)' },
      ],
      description: rt(
        { p: 'Selective pallet racking is the most popular warehouse storage solution because every pallet can be reached by forklift without moving any other pallet.' },
        { p: 'Our team handles site survey, load calculation, warehouse layout, installation and final inspection.' },
      ),
    },
  },
  {
    slug: 'rak-longspan-medium-duty',
    featured: true,
    category: 'racking-gudang',
    segments: ['enterprise', 'sme'],
    id: {
      name: 'Rak Longspan Medium Duty',
      summary: 'Rak gudang tanpa baut untuk barang karton dan stok manual, cepat dirakit.',
      minOrder: '1 unit',
      features: [{ text: 'Perakitan tanpa baut' }, { text: 'Alas papan partikel atau plat besi' }, { text: 'Bisa disambung (add-on)' }],
      specs: [
        { label: S.id.load, value: '300–500 kg / level' },
        { label: S.id.size, value: 'P 200 × L 60 × T 200 cm (standar)' },
        { label: S.id.finish, value: 'Powder coating' },
      ],
      description: rt({ p: 'Ideal untuk gudang UMKM, toko grosir, dan area spare part yang membutuhkan rak kuat dengan harga efisien.' }),
    },
    en: {
      name: 'Medium-Duty Longspan Shelving',
      summary: 'Boltless warehouse shelving for cartons and hand-picked stock, quick to assemble.',
      minOrder: '1 unit',
      features: [{ text: 'Boltless assembly' }, { text: 'Particle-board or steel decking' }, { text: 'Add-on bays available' }],
      specs: [
        { label: S.en.load, value: '300–500 kg / level' },
        { label: S.en.size, value: 'L 200 × D 60 × H 200 cm (standard)' },
        { label: S.en.finish, value: 'Powder coating' },
      ],
      description: rt({ p: 'Ideal for small warehouses, wholesale shops and spare-part stores that need strong shelving at an efficient price.' }),
    },
  },
  {
    slug: 'rak-boltless-5-susun',
    category: 'rak-serbaguna',
    segments: ['sme', 'enterprise'],
    id: {
      name: 'Rak Boltless 5 Susun',
      summary: 'Rak serbaguna tanpa baut untuk arsip, stok toko, dan gudang kecil.',
      minOrder: '1 unit',
      features: [{ text: 'Rakit dalam 10 menit tanpa alat' }, { text: 'Tinggi ambalan dapat diatur' }, { text: 'Cocok untuk kantor & toko' }],
      specs: [
        { label: S.id.material, value: 'Baja cold-rolled' },
        { label: S.id.thick, value: 'Tiang 1,5 mm, ambalan 0,8 mm' },
        { label: S.id.load, value: '150 kg / ambalan' },
        { label: S.id.size, value: 'P 90 × L 40 × T 180 cm' },
      ],
      description: rt({ p: 'Rak boltless kami adalah pilihan favorit UMKM karena kokoh, mudah dipindahkan, dan harganya terjangkau.' }),
    },
    en: {
      name: '5-Tier Boltless Shelving',
      summary: 'Versatile boltless shelving for archives, shop stock and small stockrooms.',
      minOrder: '1 unit',
      features: [{ text: 'Assembles in 10 minutes, no tools' }, { text: 'Adjustable shelf heights' }, { text: 'Perfect for offices & shops' }],
      specs: [
        { label: S.en.material, value: 'Cold-rolled steel' },
        { label: S.en.thick, value: 'Posts 1.5 mm, shelves 0.8 mm' },
        { label: S.en.load, value: '150 kg / shelf' },
        { label: S.en.size, value: 'W 90 × D 40 × H 180 cm' },
      ],
      description: rt({ p: 'Our boltless shelving is a favourite with small businesses: sturdy, easy to move and affordable.' }),
    },
  },
  {
    slug: 'rak-gondola-minimarket',
    category: 'rak-serbaguna',
    segments: ['sme', 'enterprise'],
    id: {
      name: 'Rak Gondola Minimarket',
      summary: 'Rak display double-side untuk minimarket, toko kelontong, dan apotek.',
      minOrder: '1 unit',
      features: [{ text: 'Single atau double side' }, { text: 'Tersedia end-cap & wall unit' }, { text: 'Price tag holder' }],
      specs: [
        { label: S.id.size, value: 'P 90 / 120 cm, T 140–200 cm' },
        { label: S.id.load, value: '60 kg / ambalan' },
        { label: S.id.color, value: 'Putih, abu, hitam' },
      ],
      description: rt({ p: 'Tampilkan produk lebih rapi dan menarik. Kami juga membantu layout toko untuk sirkulasi pelanggan yang optimal.' }),
    },
    en: {
      name: 'Retail Gondola Shelving',
      summary: 'Double-sided display shelving for minimarkets, grocery shops and pharmacies.',
      minOrder: '1 unit',
      features: [{ text: 'Single or double sided' }, { text: 'End-caps & wall units available' }, { text: 'Price tag holders' }],
      specs: [
        { label: S.en.size, value: 'W 90 / 120 cm, H 140–200 cm' },
        { label: S.en.load, value: '60 kg / shelf' },
        { label: S.en.color, value: 'White, grey, black' },
      ],
      description: rt({ p: 'Display your products neatly and attractively. We also help plan store layouts for better customer flow.' }),
    },
  },
  {
    slug: 'loker-karyawan-6-pintu',
    category: 'loker',
    segments: ['enterprise', 'sme'],
    id: {
      name: 'Loker Karyawan 6 Pintu',
      summary: 'Loker besi 2 kolom × 3 pintu untuk ruang ganti karyawan pabrik dan kantor.',
      minOrder: '1 unit',
      features: [{ text: 'Kunci individual atau gembok' }, { text: 'Ventilasi udara di setiap pintu' }, { text: 'Label nomor pintu' }],
      specs: [
        { label: S.id.thick, value: 'Body 0,6 mm, pintu 0,7 mm' },
        { label: S.id.size, value: 'L 76 × D 45 × T 185 cm' },
        { label: S.id.finish, value: 'Powder coating anti karat' },
      ],
      description: rt({ p: 'Loker kami dipakai di ruang ganti pabrik, rumah sakit, dan kantor. Tersedia konfigurasi 2 hingga 24 pintu.' }),
    },
    en: {
      name: '6-Door Staff Locker',
      summary: 'Steel locker, 2 columns × 3 doors, for factory and office changing rooms.',
      minOrder: '1 unit',
      features: [{ text: 'Individual key lock or padlock hasp' }, { text: 'Ventilation on every door' }, { text: 'Numbered door labels' }],
      specs: [
        { label: S.en.thick, value: 'Body 0.6 mm, doors 0.7 mm' },
        { label: S.en.size, value: 'W 76 × D 45 × H 185 cm' },
        { label: S.en.finish, value: 'Anti-rust powder coating' },
      ],
      description: rt({ p: 'Our lockers are used in factory changing rooms, hospitals and offices. Available in 2 to 24-door configurations.' }),
    },
  },
  {
    slug: 'loker-12-pintu',
    icon: 'locker12',
    featured: true,
    category: 'loker',
    segments: ['enterprise'],
    id: {
      name: 'Loker 12 Pintu Sekolah & Gym',
      summary: 'Loker kompak 3 kolom × 4 pintu untuk sekolah, gym, dan kolam renang.',
      minOrder: '5 unit',
      features: [{ text: 'Opsi kunci digital / RFID' }, { text: 'Tahan lembap' }],
      specs: [
        { label: S.id.size, value: 'L 90 × D 45 × T 180 cm' },
        { label: S.id.finish, value: 'Powder coating' },
      ],
      description: rt({ p: 'Tersedia pilihan kunci digital untuk fasilitas modern.' }),
    },
    en: {
      name: '12-Door School & Gym Locker',
      summary: 'Compact 3-column × 4-door locker for schools, gyms and pools.',
      minOrder: '5 units',
      features: [{ text: 'Digital / RFID lock option' }, { text: 'Humidity resistant' }],
      specs: [
        { label: S.en.size, value: 'W 90 × D 45 × H 180 cm' },
        { label: S.en.finish, value: 'Powder coating' },
      ],
      description: rt({ p: 'Digital lock options available for modern facilities.' }),
    },
  },
  {
    slug: 'workbench-heavy-duty',
    category: 'meja-kerja',
    segments: ['enterprise', 'sme'],
    id: {
      name: 'Workbench Heavy Duty',
      summary: 'Meja kerja baja dengan pegboard dan laci untuk bengkel dan produksi.',
      minOrder: '1 unit',
      features: [{ text: 'Top plat 3 mm / kayu laminasi' }, { text: 'Pegboard untuk perkakas' }, { text: 'Opsi roda & stopkontak' }],
      specs: [
        { label: S.id.load, value: '1.000 kg' },
        { label: S.id.size, value: 'P 180 × L 75 × T 85 cm' },
      ],
      description: rt({ p: 'Meja kerja yang kokoh untuk perakitan, maintenance, dan quality control.' }),
    },
    en: {
      name: 'Heavy-Duty Workbench',
      summary: 'Steel workbench with pegboard and drawers for workshops and production.',
      minOrder: '1 unit',
      features: [{ text: '3 mm steel or laminated wood top' }, { text: 'Tool pegboard' }, { text: 'Optional castors & power sockets' }],
      specs: [
        { label: S.en.load, value: '1,000 kg' },
        { label: S.en.size, value: 'L 180 × D 75 × H 85 cm' },
      ],
      description: rt({ p: 'A rock-solid bench for assembly, maintenance and quality control.' }),
    },
  },
  {
    slug: 'filing-cabinet-4-laci',
    category: 'lemari-kabinet',
    icon: 'filing',
    segments: ['sme', 'enterprise'],
    id: {
      name: 'Filing Cabinet 4 Laci',
      summary: 'Lemari arsip besi 4 laci dengan rel teleskopik dan central lock.',
      minOrder: '1 unit',
      features: [{ text: 'Rel teleskopik halus' }, { text: 'Central lock' }],
      specs: [{ label: S.id.size, value: 'L 46 × D 62 × T 132 cm' }],
      description: rt({ p: 'Menyimpan dokumen dengan aman dan rapi.' }),
    },
    en: {
      name: '4-Drawer Filing Cabinet',
      summary: 'Steel 4-drawer filing cabinet with telescopic runners and central lock.',
      minOrder: '1 unit',
      features: [{ text: 'Smooth telescopic runners' }, { text: 'Central locking' }],
      specs: [{ label: S.en.size, value: 'W 46 × D 62 × H 132 cm' }],
      description: rt({ p: 'Keeps documents safe and organised.' }),
    },
  },
  {
    slug: 'lemari-obat-kaca',
    category: 'lemari-kabinet',
    segments: ['sme', 'enterprise'],
    id: {
      name: 'Lemari Obat Pintu Kaca',
      summary: 'Lemari besi dengan pintu kaca untuk menyimpan obat dan alat kesehatan — seukuran filing cabinet.',
      minOrder: '1 unit',
      features: [
        { text: 'Pintu kaca — isi terlihat tanpa membuka lemari' },
        { text: 'Ambalan dapat disetel ketinggiannya' },
        { text: 'Kunci pintu untuk keamanan obat' },
        { text: 'Permukaan mudah dibersihkan' },
      ],
      specs: [
        { label: S.id.material, value: 'Baja cold-rolled' },
        { label: S.id.size, value: 'L 46 × D 62 × T 132 cm (seukuran filing cabinet)' },
        { label: 'Pintu', value: 'Rangka besi dengan kaca 5 mm' },
        { label: 'Ambalan', value: '4 ambalan, dapat disetel' },
        { label: S.id.finish, value: 'Powder coating' },
        { label: S.id.color, value: 'Putih (atau sesuai permintaan)' },
      ],
      description: rt(
        { p: 'Lemari obat pintu kaca untuk apotek, klinik, rumah sakit, dan ruang UKS sekolah atau kantor. Isi lemari terlihat jelas dari luar sehingga stok obat mudah diperiksa, sementara pintu berkunci menjaga obat tetap aman.' },
        { p: 'Ukurannya setara filing cabinet, sehingga muat di ruangan yang terbatas. Ukuran, jumlah ambalan, dan warna dapat disesuaikan.' },
      ),
    },
    en: {
      name: 'Glass-Door Medicine Cabinet',
      summary: 'Steel cabinet with glass doors for storing medicines and medical supplies — the size of a filing cabinet.',
      minOrder: '1 unit',
      features: [
        { text: 'Glass doors — see the contents without opening' },
        { text: 'Height-adjustable shelves' },
        { text: 'Lockable doors to keep medicines secure' },
        { text: 'Easy-to-clean surfaces' },
      ],
      specs: [
        { label: S.en.material, value: 'Cold-rolled steel' },
        { label: S.en.size, value: 'W 46 × D 62 × H 132 cm (filing-cabinet size)' },
        { label: 'Doors', value: 'Steel frame with 5 mm glass' },
        { label: 'Shelves', value: '4 adjustable shelves' },
        { label: S.en.finish, value: 'Powder coating' },
        { label: S.en.color, value: 'White (or to order)' },
      ],
      description: rt(
        { p: 'A glass-door medicine cabinet for pharmacies, clinics, hospitals and first-aid rooms in schools or offices. The contents are visible at a glance, making stock checks easy, while the lockable doors keep medicines secure.' },
        { p: 'It has the footprint of a filing cabinet, so it fits in tight spaces. Size, number of shelves and colour can be customised.' },
      ),
    },
  },
  {
    slug: 'lemari-laci-sliding',
    featured: true,
    category: 'lemari-kabinet',
    icon: 'drawers',
    segments: ['sme', 'enterprise'],
    id: {
      name: 'Lemari Laci Sliding',
      summary: 'Lemari besi dengan banyak laci sliding di atas rel — untuk alat tulis, perlengkapan, dan barang kecil.',
      minOrder: '1 unit',
      features: [
        { text: 'Laci meluncur halus di atas rel' },
        { text: 'Label nama di setiap laci' },
        { text: 'Kunci untuk keamanan isi' },
        { text: 'Jumlah dan tinggi laci bisa custom' },
      ],
      specs: [
        { label: S.id.material, value: 'Baja cold-rolled' },
        { label: S.id.size, value: 'L 90 × D 45 × T 110 cm' },
        { label: 'Laci', value: '10 laci sliding dengan rel' },
        { label: S.id.finish, value: 'Powder coating' },
        { label: S.id.color, value: 'Abu-abu (atau sesuai permintaan)' },
      ],
      description: rt(
        { p: 'Lemari laci sliding untuk sekolah, kantor, dan workshop. Setiap laci meluncur di atas rel sehingga mudah dibuka, dan dapat diberi label agar barang mudah ditemukan.' },
        { p: 'Jumlah laci, ukuran, dan warna dapat disesuaikan dengan kebutuhan Anda.' },
      ),
    },
    en: {
      name: 'Sliding Drawer Cabinet',
      summary: 'Steel cabinet with multiple sliding drawers on runners — for stationery, supplies and small items.',
      minOrder: '1 unit',
      features: [
        { text: 'Drawers glide smoothly on runners' },
        { text: 'Label holder on every drawer' },
        { text: 'Lockable for secure storage' },
        { text: 'Custom number and height of drawers' },
      ],
      specs: [
        { label: S.en.material, value: 'Cold-rolled steel' },
        { label: S.en.size, value: 'W 90 × D 45 × H 110 cm' },
        { label: 'Drawers', value: '10 sliding drawers on runners' },
        { label: S.en.finish, value: 'Powder coating' },
        { label: S.en.color, value: 'Grey (or to order)' },
      ],
      description: rt(
        { p: 'A sliding drawer cabinet for schools, offices and workshops. Each drawer runs on rails so it opens easily, and can be labelled so items are quick to find.' },
        { p: 'The number of drawers, size and colour can be customised to your needs.' },
      ),
    },
  },
  {
    slug: 'troli-platform',
    category: 'troli',
    segments: ['enterprise', 'sme'],
    id: {
      name: 'Troli Platform',
      summary: 'Troli dorong besi untuk memindahkan barang di gudang dan toko.',
      minOrder: '1 unit',
      features: [{ text: 'Roda PU anti bekas' }, { text: '2 roda rem' }],
      specs: [{ label: S.id.load, value: '300 kg' }],
      description: rt({ p: 'Troli serbaguna yang kuat untuk operasional harian.' }),
    },
    en: {
      name: 'Platform Trolley',
      summary: 'Steel push trolley for moving goods in warehouses and shops.',
      minOrder: '1 unit',
      features: [{ text: 'Non-marking PU wheels' }, { text: '2 braked castors' }],
      specs: [{ label: S.en.load, value: '300 kg' }],
      description: rt({ p: 'A strong all-round trolley for daily operations.' }),
    },
  },
  {
    slug: 'fabrikasi-custom',
    category: 'fabrikasi-custom',
    segments: ['enterprise', 'sme'],
    id: {
      name: 'Fabrikasi Logam Custom',
      summary: 'Punya desain sendiri? Kami produksi sesuai gambar kerja — dari 1 unit prototipe hingga ribuan unit.',
      minOrder: '1 unit (prototipe)',
      features: [{ text: 'Laser cutting & CNC bending' }, { text: 'Pengelasan MIG/TIG' }, { text: 'Gratis konsultasi desain' }],
      specs: [
        { label: S.id.material, value: 'Plat besi, stainless, aluminium' },
        { label: S.id.finish, value: 'Powder coat, galvanis, hairline' },
      ],
      description: rt(
        { p: 'Tim engineering kami membantu mengubah ide atau sketsa menjadi gambar kerja, prototipe, lalu produksi massal.' },
        { ul: ['Display & fixture retail', 'Rangka mesin & konveyor', 'Furnitur kantor & sekolah'] },
      ),
    },
    en: {
      name: 'Custom Metal Fabrication',
      summary: 'Have your own design? We build to your drawings — from a single prototype to thousands of units.',
      minOrder: '1 unit (prototype)',
      features: [{ text: 'Laser cutting & CNC bending' }, { text: 'MIG/TIG welding' }, { text: 'Free design consultation' }],
      specs: [
        { label: S.en.material, value: 'Mild steel, stainless, aluminium' },
        { label: S.en.finish, value: 'Powder coat, galvanised, hairline' },
      ],
      description: rt(
        { p: 'Our engineering team turns ideas or sketches into working drawings, prototypes and then volume production.' },
        { ul: ['Retail displays & fixtures', 'Machine frames & conveyors', 'Office & school furniture'] },
      ),
    },
  },
]

// Portfolio posts: no client names, locations or years — just the work.
export const projects = [
  {
    slug: 'produksi-racking-gudang',
    featured: true,
    products: ['selective-pallet-racking', 'rak-longspan-medium-duty'],
    id: {
      title: 'Produksi Racking Gudang',
      industry: 'Logistik & Gudang',
      summary:
        'Perancangan, produksi, dan pemasangan sistem racking gudang untuk penyimpanan palet dan barang karton.',
      body: rt(
        { p: 'Gudang membutuhkan kapasitas penyimpanan yang lebih besar dengan akses cepat ke setiap palet. Kami merancang layout racking yang memaksimalkan ruang vertikal sekaligus menjaga lorong forklift tetap efisien.' },
        { h2: 'Lingkup pekerjaan' },
        { ul: [
          'Survei lokasi dan perhitungan beban',
          'Desain layout dan gambar teknis',
          'Produksi upright, beam, dan aksesori di workshop kami',
          'Finishing powder coating',
          'Pengiriman dan pemasangan di lokasi',
        ] },
        { p: 'Hasilnya, gudang dapat menyimpan lebih banyak barang dengan susunan yang rapi, aman, dan mudah diakses.' },
      ),
    },
    en: {
      title: 'Warehouse Racking Production',
      industry: 'Logistics & Warehousing',
      summary: 'Design, fabrication and installation of a warehouse racking system for pallet and carton storage.',
      body: rt(
        { p: 'The warehouse needed more storage capacity with quick access to every pallet. We designed a racking layout that makes the most of vertical space while keeping forklift aisles efficient.' },
        { h2: 'Scope of work' },
        { ul: [
          'Site survey and load calculation',
          'Layout design and technical drawings',
          'Fabrication of uprights, beams and accessories in our workshop',
          'Powder-coat finishing',
          'Delivery and on-site installation',
        ] },
        { p: 'The result: more goods stored in a layout that is tidy, safe and easy to reach.' },
      ),
    },
  },
  {
    slug: 'loker-institusi-pendidikan',
    featured: true,
    products: ['loker-12-pintu', 'filing-cabinet-4-laci', 'lemari-obat-kaca', 'lemari-laci-sliding'],
    id: {
      title: 'Filing Cabinet dan Loker Siswa untuk Institusi Pendidikan',
      industry: 'Pendidikan',
      summary:
        'Loker siswa, filing cabinet untuk arsip sekolah, dan lemari obat untuk ruang UKS — satu paket furnitur logam untuk institusi pendidikan.',
      body: rt(
        { p: 'Institusi pendidikan membutuhkan penyimpanan yang aman dan rapi untuk siswa, staf, dan administrasi. Kami memproduksi loker siswa, filing cabinet untuk arsip, serta lemari obat untuk ruang UKS dalam satu proyek.' },
        { h2: 'Lingkup pekerjaan' },
        { ul: [
          'Loker siswa 12 pintu dengan ventilasi dan penomoran yang jelas',
          'Filing cabinet untuk arsip dan dokumen sekolah',
          'Lemari obat pintu kaca untuk ruang UKS',
          'Lemari laci sliding untuk alat tulis dan perlengkapan',
          'Finishing powder coating tahan gores dalam warna pilihan',
          'Pengiriman dan pemasangan di lokasi',
        ] },
        { p: 'Semua unit dirancang kokoh untuk pemakaian harian yang intensif dan mudah dirawat.' },
      ),
    },
    en: {
      title: 'Filing Cabinets and Student Lockers for Educational Institutions',
      industry: 'Education',
      summary:
        'Student lockers, filing cabinets for school records and a medicine cabinet for the first-aid room — one metal furniture package for educational institutions.',
      body: rt(
        { p: 'Educational institutions need safe, organised storage for students, staff and administration. In one project we produced student lockers, filing cabinets for records and a medicine cabinet for the first-aid room.' },
        { h2: 'Scope of work' },
        { ul: [
          '12-door student lockers with ventilation and clear numbering',
          'Filing cabinets for school records and documents',
          'Glass-door medicine cabinet for the first-aid room',
          'Sliding drawer cabinets for stationery and supplies',
          'Scratch-resistant powder coating in the chosen colours',
          'Delivery and on-site installation',
        ] },
        { p: 'Every unit is built to withstand intensive daily use and is easy to maintain.' },
      ),
    },
  },
  {
    slug: 'rak-display-department-store',
    featured: true,
    products: ['rak-gondola-minimarket', 'rak-boltless-5-susun', 'troli-platform'],
    id: {
      title: 'Rak Display untuk Department Store',
      industry: 'Retail',
      summary:
        'Rak gondola, rak dinding, dan rak gudang untuk berbagai departemen dalam sebuah department store — dari fashion hingga kebutuhan rumah tangga.',
      body: rt(
        { p: 'Department store membutuhkan sistem rak yang seragam namun fleksibel untuk banyak departemen sekaligus — fashion, kosmetik, perlengkapan rumah tangga, hingga area kebutuhan sehari-hari — ditambah rak yang kuat untuk stok di gudang belakang.' },
        { h2: 'Lingkup pekerjaan' },
        { ul: [
          'Rak dinding dan display untuk area fashion dan aksesori',
          'Rak gondola single dan double side untuk lorong antar departemen',
          'Rak stok dan troli untuk gudang belakang dan pengisian ulang',
          'Warna dan ukuran seragam sesuai identitas toko',
          'Produksi, pengiriman, dan pemasangan bertahap per lantai',
        ] },
        { p: 'Hasilnya, setiap departemen tampil rapi dan konsisten, pelanggan lebih mudah menemukan produk, dan tim toko dapat mengisi ulang stok dengan lebih cepat.' },
      ),
    },
    en: {
      title: 'Department Store Display Shelving',
      industry: 'Retail',
      summary:
        'Gondola, wall and stockroom shelving for every department of a department store — from fashion to household goods.',
      body: rt(
        { p: 'A department store needs a shelving system that is consistent yet flexible across many departments at once — fashion, cosmetics, homeware and everyday essentials — plus strong storage for stock in the back of house.' },
        { h2: 'Scope of work' },
        { ul: [
          'Wall shelving and displays for fashion and accessories',
          'Single and double-sided gondolas for the aisles between departments',
          'Stockroom shelving and trolleys for the back of house and restocking',
          'Uniform colours and sizes matched to the store identity',
          'Fabrication, delivery and floor-by-floor installation',
        ] },
        { p: 'The result: every department looks tidy and consistent, customers find products more easily, and store staff restock faster.' },
      ),
    },
  },
]

export const siteSettings = {
  base: {
    companyName: 'PT Vero Inti Prima',
    phone: '+62 852-8883-5381',
    whatsapp: '6285288835381',
    email: 'marketing@verointiprima.com',
    mapEmbedUrl: '',
  },
  id: {
    tagline: 'Furnitur & Racking Logam',
    footerText:
      'Produsen furnitur logam dan sistem racking — melayani perusahaan besar hingga UMKM di seluruh Indonesia.',
    address:
      'One Pacific Place, Lantai 15\nSudirman Central Business District\nJl. Jend. Sudirman Kav. 52-53\nJakarta 12190, Indonesia',
    openingHours: 'Senin–Jumat 08.00–17.00',
    metaDescription:
      'Produsen racking gudang, rak, loker, meja kerja, dan furnitur logam custom untuk perusahaan dan UMKM.',
  },
  en: {
    tagline: 'Metal Furniture & Racking',
    footerText:
      'Manufacturer of metal furniture and racking systems — serving enterprises and small businesses across Indonesia.',
    address:
      'One Pacific Place, 15th Floor\nSudirman Central Business District\nJl. Jend. Sudirman Kav. 52-53\nJakarta 12190, Indonesia',
    openingHours: 'Mon–Fri 08:00–17:00',
    metaDescription:
      'Manufacturer of warehouse racking, shelving, lockers, workbenches and custom metal furniture for enterprises and SMEs.',
  },
}

export const homePage = {
  // "Most requested" on the home page, in display order
  featuredProducts: ['rak-longspan-medium-duty', 'lemari-laci-sliding', 'loker-12-pintu'],
  stats: ['50.000+', '8', '±7'],
  id: {
    hero: {
      eyebrow: 'Produsen Furnitur Logam',
      heading: 'Racking, loker & furnitur logam yang dibuat untuk bekerja keras.',
      subheading:
        'Dari gudang distribusi hingga toko pertama Anda — kami merancang, memproduksi, dan memasang furnitur logam yang kuat, rapi, dan tahan lama.',
    },
    statLabels: ['unit diproduksi', 'lini produk', 'hari produksi rata-rata'],
    segments: {
      heading: 'Skala berapa pun, kualitasnya sama.',
      subheading: 'Kami melayani perusahaan besar dengan proyek ribuan unit, sekaligus UMKM yang baru membutuhkan satu rak atau satu loker.',
      enterprise: {
        title: 'Perusahaan & gudang besar',
        text: 'Solusi end-to-end untuk proyek berskala besar dengan standar keamanan dan dokumentasi lengkap.',
        points: ['Survei & desain layout gudang', 'Perhitungan beban & gambar teknis', 'Tim instalasi bersertifikat', 'Dokumen tender & garansi'],
      },
      sme: {
        title: 'UMKM & toko',
        text: 'Mulai dari satu unit dengan harga transparan — cocok untuk toko, kafe, bengkel, dan gudang kecil.',
        points: ['Tanpa minimum order besar', 'Ukuran & warna bisa custom', 'Konsultasi gratis via WhatsApp', 'Pengiriman & pemasangan'],
      },
    },
    process: {
      heading: 'Dari konsultasi hingga terpasang.',
      steps: [
        { title: 'Konsultasi', text: 'Ceritakan kebutuhan, ukuran ruang, dan anggaran Anda — gratis.' },
        { title: 'Desain & penawaran', text: 'Kami buat gambar kerja, layout, dan penawaran harga transparan.' },
        { title: 'Produksi', text: 'Diproduksi di workshop kami dengan kontrol kualitas di setiap tahap.' },
        { title: 'Kirim & pasang', text: 'Tim kami mengirim dan memasang di lokasi Anda, siap pakai.' },
      ],
    },
    industries: {
      heading: 'Industri yang kami layani',
      items: ['Logistik & Gudang', 'Retail & Minimarket', 'Manufaktur', 'Otomotif', 'F&B', 'Rumah Sakit', 'Pendidikan', 'Perkantoran'],
    },
    cta: {
      heading: 'Siap merapikan ruang Anda?',
      text: 'Kirim ukuran ruang dan kebutuhan Anda — kami balas dengan rekomendasi dan harga dalam 1 hari kerja.',
    },
  },
  en: {
    hero: {
      eyebrow: 'Metal Furniture Manufacturer',
      heading: 'Racking, lockers & metal furniture built to work hard.',
      subheading:
        'From distribution centres to your very first shop — we design, fabricate and install metal furniture that is strong, clean and built to last.',
    },
    statLabels: ['units produced', 'product lines', 'days average lead time'],
    segments: {
      heading: 'Any scale, the same quality.',
      subheading: 'We serve large enterprises with projects of thousands of units — and small businesses that need just one shelf or one locker.',
      enterprise: {
        title: 'Enterprises & large warehouses',
        text: 'End-to-end solutions for large projects, with full safety standards and documentation.',
        points: ['Site survey & warehouse layout', 'Load calculations & technical drawings', 'Certified installation crews', 'Tender documents & warranty'],
      },
      sme: {
        title: 'Small & medium businesses',
        text: 'Start from a single unit with transparent pricing — ideal for shops, cafés, workshops and small stockrooms.',
        points: ['No large minimum order', 'Custom sizes & colours', 'Free consultation on WhatsApp', 'Delivery & installation'],
      },
    },
    process: {
      heading: 'From first chat to fully installed.',
      steps: [
        { title: 'Consult', text: 'Tell us your needs, room size and budget — free of charge.' },
        { title: 'Design & quote', text: 'We prepare drawings, a layout and a transparent quotation.' },
        { title: 'Fabricate', text: 'Built in our own workshop with quality checks at every stage.' },
        { title: 'Deliver & install', text: 'Our crew delivers and installs on site, ready to use.' },
      ],
    },
    industries: {
      heading: 'Industries we serve',
      items: ['Logistics & Warehousing', 'Retail & Minimarkets', 'Manufacturing', 'Automotive', 'Food & Beverage', 'Healthcare', 'Education', 'Offices'],
    },
    cta: {
      heading: 'Ready to organise your space?',
      text: 'Send us your room size and requirements — we reply with recommendations and pricing within one business day.',
    },
  },
}

export const aboutPage = {
  facts: [] as string[],
  id: {
    heading: 'Kami membuat furnitur logam yang dipakai setiap hari.',
    intro: 'Berawal dari bengkel kecil, kini kami adalah produsen furnitur logam dan racking yang melayani ratusan klien di seluruh Indonesia.',
    story: rt(
      { h2: 'Cerita kami' },
      { p: 'Kami memulai perjalanan sebagai perusahaan kecil — dengan tim yang ringkas, peralatan sederhana, dan tekad untuk membuat furnitur logam yang kuat dan rapi.' },
      { p: 'Kualitas dan ketepatan waktu membuat kami dipercaya oleh sejumlah mitra. Kepercayaan itulah yang mendorong kami untuk terus berkembang.' },
      { p: 'Seiring bertumbuhnya kebutuhan pelanggan, kami berinvestasi pada mesin produksi yang lebih modern, pindah ke workshop yang lebih luas dan sesuai, serta membentuk tim distribusi sendiri agar setiap pesanan sampai dengan aman dan tepat waktu.' },
      { p: 'Kami bukan sekadar industri logam. Di era teknologi dan AI, kami cepat beradaptasi dan menerapkan teknologi terbaru dalam proses internal kami — terutama di tim desain. Hasilnya, desain kami lebih presisi dan kualitas produk yang kami kirimkan kepada pelanggan semakin baik.' },
    ),
    factLabels: [] as string[],
    values: [
      { title: 'Kuat & presisi', text: 'Material terukur dan proses produksi terkontrol.' },
      { title: 'Transparan', text: 'Penawaran jelas tanpa biaya tersembunyi.' },
      { title: 'Tepat waktu', text: 'Jadwal produksi dan pemasangan yang bisa diandalkan.' },
      { title: 'Untuk semua skala', text: 'Dari satu unit hingga ribuan unit.' },
    ],
    capabilities: ['Laser cutting CNC', 'CNC bending', 'Punching', 'Pengelasan MIG/TIG', 'Powder coating', 'Desain & gambar teknik'],
  },
  en: {
    heading: 'We build metal furniture that gets used every day.',
    intro: 'What began as a small workshop is now a metal furniture and racking manufacturer serving hundreds of clients across Indonesia.',
    story: rt(
      { h2: 'Our story' },
      { p: 'We started out as a small company — a compact team, simple equipment and a commitment to building metal furniture that is strong and well made.' },
      { p: 'Our quality and reliability earned the trust of several partners, and that trust is what pushed us to keep growing.' },
      { p: 'As our customers’ needs grew, we invested in more advanced machinery, moved into a larger, better-suited workshop, and built our own distribution team so every order arrives safely and on time.' },
      { p: 'We are more than a metal manufacturer. In the age of technology and AI, we adapt quickly and bring the latest tools into our internal processes — especially in our design team. The result is more precise designs and better-quality products for our customers.' },
    ),
    factLabels: [] as string[],
    values: [
      { title: 'Strong & precise', text: 'Measured materials and controlled production.' },
      { title: 'Transparent', text: 'Clear quotations with no hidden costs.' },
      { title: 'On time', text: 'Reliable production and installation schedules.' },
      { title: 'For every scale', text: 'From a single unit to thousands.' },
    ],
    capabilities: ['CNC laser cutting', 'CNC bending', 'Punching', 'MIG/TIG welding', 'Powder coating', 'Design & technical drawing'],
  },
}
