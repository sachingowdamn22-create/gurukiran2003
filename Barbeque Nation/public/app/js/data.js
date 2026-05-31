// Shared data — menu items, locations, etc.
const MENU = [
  // Starters
  { id:1, cat:'starters', name:'Tandoori Paneer Tikka', desc:'Cottage cheese cubes marinated in yogurt & spices, charred in tandoor.', price:349, veg:true, img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80' },
  { id:2, cat:'starters', name:'Smoky Chicken Wings', desc:'Hickory-smoked wings glazed with house BBQ sauce.', price:429, veg:false, img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&q=80' },
  { id:3, cat:'starters', name:'Cajun Spiced Prawns', desc:'Jumbo prawns tossed in fiery cajun butter.', price:549, veg:false, img:'https://images.unsplash.com/photo-1625938144755-652e08e359b7?w=600&q=80' },
  { id:4, cat:'starters', name:'Crispy Veg Lollipops', desc:'Crunchy mixed vegetable lollipops with sweet chili dip.', price:289, veg:true, img:'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&q=80' },

  // Main course
  { id:5, cat:'main', name:'Slow-Cooked BBQ Ribs', desc:'12-hour smoked pork ribs glazed with bourbon BBQ.', price:799, veg:false, img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80' },
  { id:6, cat:'main', name:'Butter Chicken Royale', desc:'Tender chicken in rich tomato-cashew gravy.', price:579, veg:false, img:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80' },
  { id:7, cat:'main', name:'Paneer Makhani', desc:'Cottage cheese simmered in silky tomato-butter sauce.', price:499, veg:true, img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80' },
  { id:8, cat:'main', name:'Dum Biryani (Mutton)', desc:'Aromatic basmati layered with slow-cooked mutton.', price:649, veg:false, img:'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600&q=80' },
  { id:9, cat:'main', name:'Veg Biryani', desc:'Fragrant basmati cooked with garden vegetables & saffron.', price:449, veg:true, img:'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=80' },

  // Desserts
  { id:10, cat:'desserts', name:'Molten Chocolate Lava', desc:'Warm dark chocolate cake with vanilla ice cream.', price:299, veg:true, img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80' },
  { id:11, cat:'desserts', name:'Gulab Jamun Cheesecake', desc:'Fusion cheesecake with rose-syrup soaked jamun.', price:259, veg:true, img:'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80' },
  { id:12, cat:'desserts', name:'Tiramisu Royale', desc:'Classic Italian dessert with espresso-soaked ladyfingers.', price:329, veg:true, img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80' },

  // Drinks
  { id:13, cat:'drinks', name:'Smoked Old Fashioned (Mocktail)', desc:'Smoky non-alcoholic twist on the classic.', price:249, veg:true, img:'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=80' },
  { id:14, cat:'drinks', name:'Mango Lassi', desc:'Thick, creamy mango yogurt drink.', price:179, veg:true, img:'https://images.unsplash.com/photo-1571805341302-f857810a1ecc?w=600&q=80' },
  { id:15, cat:'drinks', name:'Cold Brew Coffee', desc:'24-hour steeped cold brew with hint of caramel.', price:219, veg:true, img:'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80' },
  { id:16, cat:'drinks', name:'Watermelon Cooler', desc:'Fresh watermelon, mint & lime over ice.', price:189, veg:true, img:'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=600&q=80' },
];

const LOCATIONS = ['Bengaluru — Indiranagar','Bengaluru — Koramangala','Mumbai — Bandra','Delhi — Connaught Place','Hyderabad — Banjara Hills','Pune — Kalyani Nagar','Chennai — Anna Nagar'];
const TIME_SLOTS = ['12:00 PM','1:00 PM','2:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM'];
