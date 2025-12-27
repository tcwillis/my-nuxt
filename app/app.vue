<script setup lang="ts">
const { data } = await useFetch('/api/movies')
</script>


<template>
  <div>
    <pre>{{ data }}</pre>
  </div>
  

</template>
