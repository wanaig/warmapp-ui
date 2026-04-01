<template>
  <component :is="layoutComponent" />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import AppLayout from '@/components/layout/AppLayout.vue'

const route = useRoute()

const layoutComponent = computed(() => {
  return route.meta.layout === 'app' ? AppLayout : AuthLayout
})
</script>
