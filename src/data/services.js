const services = [
  {
    id: 'service-carpet',
    title: 'Halı Yıkama',
    desc: 'Halılarınız leke, toz ve kötü kokudan arındırılarak hijyenik şekilde yıkanır.',
    icon: 'WashingMachine',
  },
  {
    id: 'service-sofa',
    title: 'Koltuk Yıkama',
    desc: 'Koltuk kumaşına uygun ekipman ve temizlik ürünleriyle yerinde derin temizlik yapılır.',
    icon: 'Armchair',
  },
  {
    id: 'service-car-interior',
    title: 'Oto İç Temizlik',
    desc: 'Araç içi yüzeyler, taban ve detay alanları profesyonel uygulamayla temizlenir.',
    icon: 'Car',
  },
  {
    id: 'service-car-seat',
    title: 'Oto Koltuk Yıkama',
    desc: 'Araç koltuklarındaki lekeler ve koku birikimleri güçlü vakumlu sistemle giderilir.',
    icon: 'CarFront',
  },
  {
    id: 'service-quilt',
    title: 'Yorgan Yıkama',
    desc: 'Yorganlarınız hijyen standartlarına uygun biçimde yıkanır ve teslimata hazırlanır.',
    icon: 'Sparkles',
  },
  {
    id: 'service-base',
    title: 'Baza Yıkama',
    desc: 'Baza yüzeylerinde biriken toz, akar ve lekeler kontrollü temizlikle uzaklaştırılır.',
    icon: 'BedDouble',
  },
  {
    id: 'service-mattress',
    title: 'Yatak Temizliği',
    desc: 'Yatak yüzeyinde hijyen, ferahlık ve güven hissi sağlayan detaylı temizlik sunulur.',
    icon: 'ShieldCheck',
  },
  {
    id: 'service-blind',
    title: 'Stor Perde Yıkama',
    desc: 'Stor perdeleriniz formu korunarak temizlenir, durulanır ve kullanıma hazır hale getirilir.',
    icon: 'PanelTop',
  },
]

export const serviceIconOptions = [
  { value: 'WashingMachine', label: 'Halı / Makine' },
  { value: 'Armchair', label: 'Koltuk' },
  { value: 'Car', label: 'Oto İç' },
  { value: 'CarFront', label: 'Oto Koltuk' },
  { value: 'Sparkles', label: 'Hijyen' },
  { value: 'BedDouble', label: 'Yatak / Baza' },
  { value: 'ShieldCheck', label: 'Güven' },
  { value: 'PanelTop', label: 'Stor Perde' },
]

export default services
