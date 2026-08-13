<script setup>
import { Icon } from '@iconify/vue'

defineProps({
  label: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: 'mdi:download'
  }
})
</script>

<template>
  <button type="button" class="btn-primary group">
    <span class="btn-primary__shine" aria-hidden="true"></span>
    <Icon :icon="icon" class="btn-primary__icon w-4 h-4" />
    <span class="btn-primary__label">{{ label }}</span>
  </button>
</template>

<style scoped>
.btn-primary {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 1.5rem;
  border: none;
  border-radius: 9999px;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #fff;
  cursor: pointer;
  overflow: hidden;
  background: linear-gradient(120deg, #1d4ed8 0%, #2563eb 45%, #0ea5e9 100%);
  background-size: 200% 100%;
  background-position: 0% 0;
  box-shadow:
    0 10px 26px -10px rgba(37, 99, 235, 0.65),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
  transition: transform 0.3s ease, box-shadow 0.3s ease, background-position 0.6s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  background-position: 100% 0;
  box-shadow:
    0 16px 36px -12px rgba(37, 99, 235, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-primary:focus-visible {
  outline: 2px solid #60a5fa;
  outline-offset: 3px;
}

.btn-primary__shine {
  position: absolute;
  top: 0;
  left: -130%;
  width: 60%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.45), transparent);
  transform: skewX(-20deg);
  transition: left 0.65s ease;
  pointer-events: none;
}

.btn-primary:hover .btn-primary__shine {
  left: 140%;
}

.btn-primary__icon {
  transition: transform 0.3s ease;
}

.btn-primary:hover .btn-primary__icon {
  transform: translateY(2px);
}

.dark .btn-primary {
  background: linear-gradient(120deg, #1e40af 0%, #1d4ed8 45%, #0ea5e9 100%);
  box-shadow:
    0 10px 26px -10px rgba(56, 130, 246, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

.dark .btn-primary:hover {
  box-shadow:
    0 16px 36px -12px rgba(56, 130, 246, 0.75),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

@media (prefers-reduced-motion: reduce) {
  .btn-primary,
  .btn-primary__shine,
  .btn-primary__icon {
    transition: none;
  }
  .btn-primary:hover .btn-primary__shine {
    left: -130%;
  }
}
</style>
