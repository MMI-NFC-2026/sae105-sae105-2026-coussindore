const form = document.querySelector("#filtre-animaux");
const result = document.querySelector("#nombre-animaux");
const animals = Array.from(document.querySelectorAll(".carte-animal"));

if (!(form instanceof HTMLFormElement) || !(result instanceof HTMLElement)) {
  throw new Error("Le formulaire de filtre ou le compteur des animaux est introuvable.");
}

const speciesFilter = form.elements.namedItem("espece");
const ageFilter = form.elements.namedItem("age");

if (!(speciesFilter instanceof HTMLSelectElement) || !(ageFilter instanceof HTMLSelectElement)) {
  throw new Error("Les filtres d’espèce et d’âge sont introuvables.");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let visibleCount = 0;

  animals.forEach((animal) => {
    const matchesSpecies = !speciesFilter.value || animal.dataset.espece === speciesFilter.value;
    const matchesAge = !ageFilter.value || animal.dataset.age === ageFilter.value;
    const isVisible = matchesSpecies && matchesAge;

    animal.hidden = !isVisible;
    if (isVisible) {
      visibleCount += 1;
    }
  });

  result.textContent = visibleCount === 0
    ? "Aucun animal ne correspond à ces filtres."
    : `${visibleCount} ${visibleCount === 1 ? "animal" : "animaux"} à l’adoption`;
});
