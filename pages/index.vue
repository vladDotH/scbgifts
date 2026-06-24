<template>
  <main class="landing">
    <section class="hero-section" aria-labelledby="hero-title">
      <div class="page-shell hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">SCBT Gifts</p>
          <h1 id="hero-title">Угощайтесь! Бесплатно =)</h1>
          <p class="hero-text">
            Это наш ответ оверпрайс вендинговым автоматам 
            и однотипному офисному корму.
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
          <p class="section-label">Информация</p>
          <h2 id="info-title">Зачем...</h2>
        </div>
        <div class="info-text">
          <p>
            Если вы устали от однообразных офисных штучек
            и вам жалко переплачивать в 2-3 раза в автоматах, 
            можете взять здесь. 
            <br>
            Всё <b>бесплатно</b>!
          </p>
          <p>
            Я и коллеги закупаем товары оптом и приносим их сюда.
            <br>
            Если вы хотите поддержать проект, то можете сделать это через ссылки ниже.
            Это необязательно и добровольно 
          </p>
        </div>
      </div>
    </section>

    <section id="links" class="links-section" aria-labelledby="links-title">
      <div class="page-shell">
        <div class="section-heading">
          <p class="section-label">Ссылки</p>
          <h2 id="links-title">Полезные переходы</h2>
        </div>

        <div class="links-grid">
          <a
            v-for="link in links"
            :key="link.title"
            class="link-card"
            :href="link.href"
          >
            <span>{{ link.title }}</span>
            <small>{{ link.description }}</small>
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const links = [
  {
    title: 'Каталог',
    description: 'Заглушка для основного раздела',
    href: '#',
  },
  {
    title: 'Контакты',
    description: 'Заглушка для связи с командой',
    href: '#',
  },
  {
    title: 'Сообщество',
    description: 'Заглушка для соцсетей и новостей',
    href: '#',
  },
]

useHead({
  title: 'Главная',
})
</script>
