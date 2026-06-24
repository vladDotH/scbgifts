<template>
  <section class="content">
    <div class="container mx-auto">
      <div class="prose">
        <h1 class="text-center">Привет!</h1>
        <p>Меня зовут Влад, я backend go/nodejs разработчик.</p>
        <p>
          Я увлекаюсь программированием и разработкой ПО различного уровня более
          8-ми лет. Разрабатываю свои открытые решения и принимаю участие в
          разработке других open-source проектов.
        </p>
        <p>
          <nuxt-link to="projects">Здесь</nuxt-link>
          вы можете ознакомиться с моими проектами.
        </p>
        <p>
          Мой Github:
          <a href="https://github.com/vladDotH">
            vladDotH
            <i
              class="inline-block i-mdi:github w-1.4em h-1.4em align-middle bg-black dark:bg-white"
            />
          </a>
        </p>
        <hr />
      </div>
    </div>
  </section>
  <div class="container mx-auto">
    <p class="text-center text-xs my-0 py-5">
      Благодарю автора данного дизайна, за предоставленный шаблон:
      <a href="https://github.com/zuramai/saugi.me"> zuramai/saugi.me </a>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'main',
})

useHead({
  title: 'Обо мне',
})
</script>
