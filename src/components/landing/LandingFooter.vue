<template>
  <footer class="page-footer">
    <p>&copy; {{ new Date().getFullYear() }} Rys3t. All rights reserved.</p>
  </footer>
</template>
<style scoped>
.page-footer {
  width: 100%;
  padding: 18px 0 8px;
  border-top: 1px solid var(--line);
  color: var(--muted);
}
p {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
}
</style>
