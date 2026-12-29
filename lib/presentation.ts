import { products } from './catalog';
import { additionalProducts, type InquiryProduct } from './additional-products';
import { workbenchGroupActive } from './workbench-products';

export const categories = [
  {
    id: 'metal-sekillendirme-makineleri',
    title: 'Metal Şekillendirme Makineleri',
    description:
      'Masaüstü silindir sac kıvırma, kollu kalıplı boru bükme, 3 toplu kutu profil yay kıvırma ve ferforje spiral bükme makineleri.',
  },
  {
    id: 'atolye-ekipman',
    title: 'Atölye Tezgâhları ve Kaynak Ekipmanları',
    description:
      'D28 / D16 delikli kaynak ve fikstür masaları, ağır hizmet çalışma tezgâhları ve profil dayama sehpaları.',
  },
  {
    id: 'endustriyel-calisma-tezgahlari',
    title: 'Endüstriyel çalışma tezgâhları',
    description: 'Sabit, tekerlekli, delikli kaynak, takım panolu, montaj, paketleme, yüksekliği ayarlanabilir, paslanmaz ve ağır hizmet tipi çalışma tezgâhı referansları.',
  },
  {
    id: 'fabrika-tasima',
    title: 'Atölye ve Fabrika Taşıma Ekipmanları',
    description:
      'Devirmeli talaş ve hurda arabaları, istiflenebilir metal kasalar, sac/levha ve profil taşıma sistemleri.',
  },
].filter(category => workbenchGroupActive || category.id !== 'endustriyel-calisma-tezgahlari');

export const groups: Record<string, string> = {
  // 1. Metal Şekillendirme Makineleri
  'manuel-silindir-sac-kivirma-makinesi': 'metal-sekillendirme-makineleri',
  'manuel-boru-ve-profil-bukme-makinesi': 'metal-sekillendirme-makineleri',
  'manuel-profil-ve-boru-kivirma-makinesi': 'metal-sekillendirme-makineleri',
  'manuel-ferforje-spiral-bukme-makinesi': 'metal-sekillendirme-makineleri',

  // 2. Atölye Tezgâhları ve Kaynak Ekipmanları
  'kaynak-masasi': 'atolye-ekipman',
  'delikli-kaynak-pleyti': 'atolye-ekipman',
  'd28-kilitleme-pimi': 'atolye-ekipman',
  'calisma-tezgahi': 'atolye-ekipman',
  'rulolu-destek-sehpasi': 'atolye-ekipman',

  // Endüstriyel çalışma tezgâhları
  'end-001': 'endustriyel-calisma-tezgahlari',
  'end-002': 'endustriyel-calisma-tezgahlari',
  'end-003': 'endustriyel-calisma-tezgahlari',
  'end-004': 'endustriyel-calisma-tezgahlari',
  'end-006': 'endustriyel-calisma-tezgahlari',
  'end-007': 'endustriyel-calisma-tezgahlari',
  'end-008': 'endustriyel-calisma-tezgahlari',
  'end-041': 'endustriyel-calisma-tezgahlari',
  'end-061': 'endustriyel-calisma-tezgahlari',

  // 3. Atölye ve Fabrika Taşıma Ekipmanları
  'talas-hurda-arabasi': 'fabrika-tasima',
  'metal-tasima-kasasi': 'fabrika-tasima',
  'sac-levha-tasima-arabasi': 'fabrika-tasima',
  'profil-tasima-arabasi': 'fabrika-tasima',
  'abkant-kalip-arabasi': 'fabrika-tasima',
  'tup-tasima-kafesi': 'fabrika-tasima',
};

export const priorityOrder: string[] = [
  // 1. Metal Şekillendirme Makineleri (4)
  'manuel-silindir-sac-kivirma-makinesi',
  'manuel-boru-ve-profil-bukme-makinesi',
  'manuel-profil-ve-boru-kivirma-makinesi',
  'manuel-ferforje-spiral-bukme-makinesi',

  // 2. Atölye Tezgâhları ve Kaynak Ekipmanları (3)
  'kaynak-masasi',
  'delikli-kaynak-pleyti',
  'rulolu-destek-sehpasi',

  // Endüstriyel çalışma tezgâhları (9)
  'end-001',
  'end-002',
  'end-003',
  'end-004',
  'end-006',
  'end-007',
  'end-008',
  'end-041',
  'end-061',

  // 3. Atölye ve Fabrika Taşıma Ekipmanları (4)
  'talas-hurda-arabasi',
  'metal-tasima-kasasi',
  'sac-levha-tasima-arabasi',
  'profil-tasima-arabasi',
].filter(id => workbenchGroupActive || groups[id] !== 'endustriyel-calisma-tezgahlari');

const allItems = [...products, ...additionalProducts];

export const catalogItems = allItems
  .filter(
    (product): product is InquiryProduct =>
      'uses' in product && product.status !== 'inactive' && priorityOrder.includes(product.id),
  )
  .map((product) => ({
    ...product,
    group: groups[product.id] || 'atolye-ekipman',
  }))
  .sort((a, b) => priorityOrder.indexOf(a.id) - priorityOrder.indexOf(b.id));
