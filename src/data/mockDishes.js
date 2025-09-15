const mockDishes = [
  {
    id: "d1",
    name: "Tandoori Chicken",
    desc: "Tandoori chicken is a dish made from chicken marinated in yogurt & spices.",
    image:
      "https://media.istockphoto.com/id/2216248449/photo/tandoori-chicken-thighs-with-green-chutney-directly-above-photo.jpg?s=2048x2048&w=is&k=20&c=dXBuwM7hmY2csozeGGHSL8DGZpKHNps40zEWkDIbVLM=",
    category: "main",
    type: "non-veg",
    ingredients: [
      { name: "Chicken", qty: "1 kg" },
      { name: "Yogurt", qty: "1 cup" },
      { name: "Tandoori Masala", qty: "2 tbsp" },
    ],
  },
  {
    id: "d2",
    name: "Dal Makhni",
    desc: "Dal makhni is a popular North Indian lentil curry.",
    image:
      "https://media.istockphoto.com/id/531241066/photo/dal-makhani-or-dal-makhani-or-daal-makhni.jpg?s=2048x2048&w=is&k=20&c=h3kYJYhhXTYD_skqyK3604MRAcJXVi_on_Vt3-x6Co0=",
    category: "main",
    type: "veg",
    ingredients: [
      { name: "Black Lentils", qty: "250 g" },
      { name: "Butter", qty: "2 tbsp" },
      { name: "Tomato Puree", qty: "1/2 cup" },
    ],
  },
  {
    id: "d3",
    name: "Cabbage Sabzi",
    desc: "Cabbage, quickly stir-fried with basic spices.",
    image:
      "https://media.istockphoto.com/id/823160016/photo/fried-patta-gobhi-or-gobi-with-green-peas-sabji-or-cabbage-sabzi-is-the-traditional-indian.jpg?s=2048x2048&w=is&k=20&c=AmKzsIvN3jhnUwuVaDFWFV8_VfjCnhJLMaz8f6IhgZw=",
    category: "main",
    type: "veg",
    ingredients: [
      { name: "Cabbage", qty: "1 medium" },
      { name: "Mustard seeds", qty: "1 tsp" },
      { name: "Oil", qty: "2 tbsp" },
    ],
  },
  {
    id: "d4",
    name: "Spring Rolls",
    desc: "Crispy veg spring rolls stuffed with mixed vegetables.",
    image:
      "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=bd4a8a2f6a6b6c4f2c4b3a1b9c9d8f7a",
    category: "starter",
    type: "veg",
    ingredients: [
      { name: "Cabbage", qty: "1 cup" },
      { name: "Carrot", qty: "1/2 cup" },
      { name: "Spring roll sheets", qty: "8 pcs" },
    ],
  },
  {
    id: "d5",
    name: "Fish Fingers",
    desc: "Crispy batter-fried fish sticks.",
    image:
      "https://images.unsplash.com/photo-1693422661424-c8dad510771e?q=80&w=2158&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "starter",
    type: "non-veg",
    ingredients: [
      { name: "Fish fillets", qty: "400 g" },
      { name: "Breadcrumbs", qty: "1 cup" },
      { name: "Egg", qty: "2 pcs" },
    ],
  },
  {
    id: "d6",
    name: "Gulab Jamun",
    desc: "Soft milk-solid based sweet syrupy dessert.",
    image:
      "https://media.istockphoto.com/id/163064596/photo/gulab-jamun.jpg?s=2048x2048&w=is&k=20&c=xCoJpX9VGS0EcxjhRJEjD1Egtuo9R5yis5oJlYa57jk=",
    category: "dessert",
    type: "veg",
    ingredients: [
      { name: "Khoya", qty: "200 g" },
      { name: "Sugar syrup", qty: "1 cup" },
      { name: "Cardamom", qty: "2 pods" },
    ],
  },
  {
    id: "d7",
    name: "Masala Fries",
    desc: "Spiced French fries, a crowd pleaser.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=3a2c1b4e5f6a7b8c9d0e1f2a3b4c5d6e",
    category: "sides",
    type: "veg",
    ingredients: [
      { name: "Potato", qty: "3 pcs" },
      { name: "Salt", qty: "to taste" },
      { name: "Chaat masala", qty: "1 tsp" },
    ],
  },
];

export default mockDishes;
