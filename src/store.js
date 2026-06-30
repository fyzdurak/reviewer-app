import { writable } from 'svelte/store';

// Tarayıcı hafızasını güvenli bir şekilde kontrol et
const getInitialData = () => {
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem('myReviews');
    if (saved) return JSON.parse(saved);
  }
  return []; // Veri yoksa boş dizi dön
};

// Değiştirilebilir store'umuzu fonksiyon sonucuyla oluşturuyoruz
export const reviewStore = writable(getInitialData());

// Store her güncellendiğinde yeni veriyi hafızaya kaydet
if (typeof localStorage !== 'undefined') {
  reviewStore.subscribe(value => {
    localStorage.setItem('myReviews', JSON.stringify(value));
  });
}