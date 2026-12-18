<script setup lang="ts">
const { analyticsOffered, choice, save } = useConsent()

const analytics = ref(choice.value?.analytics ?? false)
const affiliation = ref(choice.value?.affiliation ?? false)
const heading = useTemplateRef<HTMLElement>('heading')

function submit(analyticsChoice: boolean, affiliationChoice: boolean) {
  save({
    ...(analyticsOffered && { analytics: analyticsChoice }),
    affiliation: affiliationChoice
  })
}

// Réouverture depuis le pied de page : le focus suit, sans le voler à la première visite.
onMounted(() => {
  if (choice.value) heading.value?.focus()
})

const buttonClasses =
  'flex-1 rounded-lg border border-primary bg-background px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary-50 sm:flex-none'
</script>

<template>
  <section
    aria-labelledby="consent-title"
    class="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto border-t border-border bg-background shadow-lg"
  >
    <div class="mx-auto max-w-6xl px-4 py-4 sm:px-6">
      <h2 id="consent-title" ref="heading" tabindex="-1" class="text-sm font-bold text-foreground">
        Vos choix sur les cookies
      </h2>
      <p class="mt-1 text-xs leading-relaxed text-muted">
        Rien n’est activé sans votre accord. Vous pouvez changer d’avis à tout moment avec « Gérer mes
        cookies », en bas de page.
        <NuxtLink to="/mentions-legales#cookies" class="font-medium text-primary underline hover:no-underline">
          En savoir plus
        </NuxtLink>
      </p>
      <div class="mt-3 flex flex-col gap-2 text-xs text-foreground sm:flex-row sm:gap-6">
        <label v-if="analyticsOffered" class="flex items-start gap-2">
          <input v-model="analytics" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-primary">
          <span><strong>Mesure d’audience</strong> (Google Analytics) : visites et clics vers les partenaires</span>
        </label>
        <label class="flex items-start gap-2">
          <input v-model="affiliation" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-primary">
          <span><strong>Affiliation</strong> (Travelpayouts) : suivi des liens partenaires</span>
        </label>
      </div>
      <div class="mt-3 flex flex-wrap gap-2">
        <button type="button" :class="buttonClasses" @click="submit(false, false)">Tout refuser</button>
        <button type="button" :class="buttonClasses" @click="submit(true, true)">Tout accepter</button>
        <button type="button" :class="buttonClasses" @click="submit(analytics, affiliation)">
          Enregistrer mes choix
        </button>
      </div>
    </div>
  </section>
</template>
