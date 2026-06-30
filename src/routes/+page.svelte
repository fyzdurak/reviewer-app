<script>
  import { reviewStore } from '../store.js';

  // Svelte 5 Reaktif Durumları ($state)
  let title = $state('');
  let type = $state('Kitap');
  let rating = $state(5);
  let review = $state('');
  let selectedFilter = $state('Hepsi');

  // Svelte 5 Türetilmiş Durumu ($derived)
  let filteredReviews = $derived($reviewStore.filter(item => {
    if (selectedFilter === 'Hepsi') return true;
    return item.type === selectedFilter;
  }));

  // Yeni İnceleme Ekleme Fonksiyonu
  function handleSubmit(event) {
    event.preventDefault(); // Svelte 5 event modifier alternatifi
    if (!title.trim() || !review.trim()) return;

    const newReview = {
      id: Date.now().toString(),
      title,
      type,
      rating,
      review,
      dateAdded: new Date().toLocaleDateString('tr-TR')
    };

    reviewStore.update(currentReviews => [newReview, ...currentReviews]);

    // Formu temizle
    title = '';
    review = '';
    rating = 5;
  }

  // İnceleme Silme Fonksiyonu
  function deleteReview(id) {
    reviewStore.update(currentReviews => currentReviews.filter(item => item.id !== id));
  }
</script>

<main class="p-8 max-w-2xl mx-auto bg-[#FFF5F8] min-h-screen rounded-2xl shadow-lg mt-6 border border-[#FFD9E6]">
  
  <header class="mb-10 text-center">
    <div class="inline-flex items-center justify-center space-x-3 mb-2">
      <span class="text-4xl">💗</span>
      <h1 class="text-4xl font-bold text-[#D84B73] tracking-tight">Tüketim Günlüğü</h1>
    </div>
    <p class="text-[#A76579] font-medium">Bana Sende Kalanları Ekle</p>
    <p class="text-[#D84B73] text-sm mt-4 bg-white inline-block px-4 py-1.5 rounded-full shadow-inner border border-[#FFE0EB]">
      Şu an sepetinde <span class="font-bold text-xl ml-1">{$reviewStore.length}</span> adet eser var.
    </p>
  </header>

  <!-- FORM ALANI -->
  <form onsubmit={handleSubmit} class="bg-white p-8 rounded-2xl shadow-md border border-[#FFE0EB] mb-10 space-y-5">
    <div class="flex items-center space-x-2">
      <span class="text-xl">🌸</span>
      <h2 class="text-2xl font-semibold text-[#D84B73]">Yeni Bir İz Bırak</h2>
    </div>
    
    <div>
      <label class="block text-sm font-semibold text-[#A76579] mb-1.5">Eser Adı Ne?</label>
      <input type="text" bind:value={title} placeholder="Örn: Dune, Inception" class="w-full border-[#FFD9E6] rounded-xl shadow-sm focus:border-[#D84B73] focus:ring-[#D84B73] focus:ring-1 transition" required />
    </div>

    <div class="grid grid-cols-2 gap-5">
      <div>
        <label class="block text-sm font-semibold text-[#A76579] mb-1.5">Bu Nedir?</label>
        <select bind:value={type} class="w-full border-[#FFD9E6] rounded-xl shadow-sm focus:border-[#D84B73] focus:ring-[#D84B73] focus:ring-1 transition">
          <option value="Kitap">📖 Kitap</option>
          <option value="Film">🎬 Film</option>
          <option value="Oyun">🎮 Oyun</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-semibold text-[#A76579] mb-1.5">Ne Kadar Sevdin? (1-5)</label>
        <input type="number" min="1" max="5" bind:value={rating} class="w-full border-[#FFD9E6] rounded-xl shadow-sm focus:border-[#D84B73] focus:ring-[#D84B73] focus:ring-1 transition" />
      </div>
    </div>

    <div>
      <label class="block text-sm font-semibold text-[#A76579] mb-1.5">İçinden Neler Geçiyor?</label>
      <textarea bind:value={review} rows="3" placeholder="Sana ne hissettirdi, neleri sevdin?" class="w-full border-[#FFD9E6] rounded-xl shadow-sm focus:border-[#D84B73] focus:ring-[#D84B73] focus:ring-1 transition" required></textarea>
    </div>

    <button type="submit" class="w-full bg-[#D84B73] text-white py-3 px-5 rounded-xl hover:bg-[#C13F66] font-bold text-lg transition duration-150 transform hover:scale-[1.01] shadow">
      Kayıt Ekle
    </button>
  </form>

  <!-- FİLTRELEME BUTONLARI -->
  <div class="flex justify-center space-x-3 mb-8">
    {#each ['Hepsi', 'Kitap', 'Film', 'Oyun'] as filterName}
      <button 
        type="button"
        onclick={() => selectedFilter = filterName}
        class="px-5 py-2 rounded-full text-sm font-semibold transition duration-150 flex items-center space-x-1.5 border {selectedFilter === filterName ? 'bg-[#D84B73] text-white shadow-md border-[#D84B73]' : 'bg-white text-[#A76579] hover:bg-[#FFF5F8] border-[#FFD9E6]'}"
      >
        <span>{filterName === 'Kitap' ? '📖' : filterName === 'Film' ? '🎬' : filterName === 'Oyun' ? '🎮' : '✨'}</span>
        <span>{filterName}</span>
      </button>
    {/each}
  </div>

  <!-- İNCELEME KARTLARI LİSTESİ -->
  <div class="space-y-5">
    {#each filteredReviews as item (item.id)}
      <div class="bg-white p-6 rounded-2xl shadow-sm border border-[#FFE0EB] flex justify-between items-start transition-all hover:shadow-md">
        <div class="space-y-2 flex-1 pr-5">
          <div class="flex items-center space-x-2.5">
            <span class="text-xs font-semibold px-3 py-1 rounded-full {item.type === 'Kitap' ? 'bg-[#EAFDF5] text-[#2D8E69]' : item.type === 'Film' ? 'bg-[#EBF7FF] text-[#2F7EBB]' : 'bg-[#F2EEFD] text-[#6A4EBB]'}">
              {item.type === 'Kitap' ? '📖' : item.type === 'Film' ? '🎬' : '🎮'} {item.type}
            </span>
            <span class="text-xs text-[#A76579] font-medium">{item.dateAdded}</span>
          </div>
          <h3 class="text-2xl font-bold text-[#3B2A30]">{item.title}</h3>
          <p class="text-[#69545A] text-base leading-relaxed whitespace-pre-line">{item.review}</p>
          <div class="text-[#D84B73] font-bold text-lg pt-2 tracking-widest">
            {'⭐'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}
          </div>
        </div>
        
        <!-- SİLME BUTONU -->
        <button onclick={() => deleteReview(item.id)} class="text-[#FFB6C1] hover:text-[#D84B73] transition duration-150 text-xl p-2 bg-[#FFF5F8] rounded-full">
          ✕
        </button>
      </div>
    {:else}
      <div class="text-center bg-white py-12 px-6 rounded-2xl border border-[#FFE0EB] shadow-inner">
        <span class="text-6xl mb-4 block">❔</span>
        <p class="text-[#A76579] font-medium text-lg">Henüz bu sepet bomboş...</p>
        <p class="text-sm text-[#FFB6C1]">Haydi, bir şeyler ekleyerek canlandır!</p>
      </div>
    {/each}
  </div>

</main>