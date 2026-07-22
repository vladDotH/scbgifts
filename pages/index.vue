<template>
  <main class="landing">
    <section class="hero-section" aria-labelledby="hero-title">
      <div class="page-shell hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">SCBT Gifts 🎁</p>
          <h1 id="hero-title">Угощайтесь! Бесплатно =)</h1>
          <p class="hero-text">
            Это наш ответ оверпрайс вендинговым автоматам и однотипному офисному
            корму.
          </p>
          <a class="primary-link" href="#links">Поддержать</a>
        </div>

        <div class="brand-mark" aria-hidden="true">
          <img src="/images/logo.png" alt="" />
        </div>
      </div>
    </section>

    <section class="info-section" aria-labelledby="info-title">
      <div class="page-shell split-section">
        <div>
          <p class="section-label">Информация 🚀</p>
          <h2 id="info-title">Зачем мы это делаем</h2>
        </div>
        <div class="info-text">
          <p>
            Если вы устали от однообразных офисных штучек и вам жалко
            переплачивать в 2-3 раза в автоматах, можете взять здесь.
            <br />
            Всё <b>бесплатно</b>!
          </p>
          <p>
            Я и коллеги закупаем товары оптом и приносим их сюда.
            <br />
            Если вы хотите поддержать проект, то можете сделать это через ссылки
            ниже. Это необязательно и добровольно
          </p>
        </div>
      </div>
    </section>

    <section id="links" class="links-section" aria-labelledby="links-title">
      <div class="page-shell">
        <div class="section-heading">
          <p class="section-label">Ссылки 🔗</p>
          <h2 id="links-title">Помочь проекту</h2>
        </div>

        <div class="links-grid">
          <a
            v-for="link in links"
            :key="link.title"
            class="link-card"
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img class="link-card__image" :src="link.image" :alt="link.title" />
            <span>{{ link.href }}</span>
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const links = [
  {
    title: 'Совкомбанк',
    image: '/images/scbqr.png',
    href: 'https://hva.im/A8mezS',
  },
  {
    title: 'T-Банк',
    image: '/images/tbqr.png',
    href: 'https://tbank.ru/cf/3qYOsD4KGdp',
  },
  {
    title: 'Сбер',
    image: '/images/sberqr.png',
    href: 'https://messenger.online.sberbank.ru/sl/90ebDy2FrBWsNr0FF',
  },
]

useHead({
  title: 'Главная',
})
</script>
