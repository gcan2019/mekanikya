import { products } from './catalog';
import { additionalProducts, type InquiryProduct } from './additional-products';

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
      'D28 / D16 delikli kaynak ve fikstür masaları, hızlı kilitleme pimleri, ağır hizmet çalışma tezgâhları ve profil dayama sehpaları.',
  },
  {
    id: 'fabrika-tasima',
    title: 'Atölye ve Fabrika Taşıma Ekipmanları',
    description:
      'Devirmeli talaş ve hurda arabaları, istiflenebilir metal kasalar, sac/levha, profil, abkant kalıp ve tüp taşıma sistemleri.',
  },
];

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

  // 2. Atölye Tezgâhları ve Kaynak Ekipmanları (5)
  'kaynak-masasi',
  'delikli-kaynak-pleyti',
  'd28-kilitleme-pimi',
  'calisma-tezgahi',
  'rulolu-destek-sehpasi',

  // 3. Atölye ve Fabrika Taşıma Ekipmanları (6)
  'talas-hurda-arabasi',
  'metal-tasima-kasasi',
  'sac-levha-tasima-arabasi',
  'profil-tasima-arabasi',
  'abkant-kalip-arabasi',
  'tup-tasima-kafesi',
];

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
