function seedData() {
  if (localStorage.getItem("seeded")) return;

  const cities = ["دمشق","حلب","حمص","اللاذقية"];

  const data = [];
  let id = 1;

  cities.forEach(city => {
    for (let i = 0; i < 10; i++) {

      data.push({
        id: id++,
        title: `عقار في ${city} ${i+1}`,
        city: city,
        type: "شقة",
        price: "100$",
        image: "https://placehold.co/400x300",
        views: 0
      });

    }
  });

  localStorage.setItem("properties", JSON.stringify(data));
  localStorage.setItem("seeded", "true");
}

seedData();