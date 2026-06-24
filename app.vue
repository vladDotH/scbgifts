<template>
  <div id="app">
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - SCB Gifts` : 'SCB Gifts'
  },
  htmlAttrs: {
    lang: 'ru',
  },
  meta: [
    {
      name: 'description',
      content: 'Простой одностраничный лендинг SCB Gifts.',
    },
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: 'any' },
  ],
})
</script>
