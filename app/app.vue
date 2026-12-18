<script setup>
useHead({
  script: [
    {
      tagPosition: 'head',
      nowprocket: '',
      'data-noptimize': '1',
      'data-cfasync': 'false',
      'data-wpfc-render': 'false',
      'seraph-accel-crit': '1',
      'data-no-defer': '1',
      'data-cmp-ab': '2',
      innerHTML: `
  (function () {
      var script = document.createElement("script");
      script.async = 1;
      script.setAttribute("data-cmp-ab","2");
      script.src = 'https://emrldtp.com/NjE5NzY0.js?t=619764';
      document.head.appendChild(script);
  })();
`
    }
  ]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
