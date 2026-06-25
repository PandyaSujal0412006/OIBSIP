// Database and LocalStorage Helper for SliceExpress

const DEFAULT_PIZZAS = [
  {
    id: 'p1',
    name: 'Classic Margherita',
    description: 'Fresh mozzarella cheese, aromatic basil leaves, and our signature slow-cooked tomato sauce on a hand-tossed crust.',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80',
    category: 'veg',
    stock: 12,
    rating: 4.8,
    prepTime: '15 mins'
  },
  {
    id: 'p2',
    name: 'Spiced Pepperoni Feast',
    description: 'Double portion of spicy pepperoni slices, loaded mozzarella cheese, and seasoned tomato sauce.',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80',
    category: 'non-veg',
    stock: 3, // Low stock on purpose
    rating: 4.9,
    prepTime: '18 mins'
  },
  {
    id: 'p3',
    name: 'Garden Veggie Supreme',
    description: 'Loaded with capsicum, crunchy sweet corn, fresh mushrooms, red onions, black olives, and juicy cherry tomatoes.',
    price: 13.49,
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80',
    category: 'veg',
    stock: 8,
    rating: 4.6,
    prepTime: '20 mins'
  },
  {
    id: 'p4',
    name: 'Smokey BBQ Chicken',
    description: 'Tender grilled chicken chunks tossed in hickory-smoked BBQ sauce, red onions, cilantro, and cheddar-mozzarella blend.',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    category: 'non-veg',
    stock: 4, // Low stock on purpose
    rating: 4.7,
    prepTime: '22 mins'
  },
  {
    id: 'p5',
    name: 'Peri Peri Paneer Delight',
    description: 'Spiced paneer cubes, capsicum, red paprika, and onions, drizzled with fiery African peri-peri sauce.',
    price: 14.29,
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80',
    category: 'veg',
    stock: 15,
    rating: 4.7,
    prepTime: '17 mins'
  },
  {
    id: 'p6',
    name: 'Garlic Parmesan Truffle',
    description: 'Creamy white garlic parmesan sauce, roasted mushrooms, spinach, mozzarella, finished with a dash of white truffle oil.',
    price: 16.49,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
    category: 'veg',
    stock: 2, // Low stock on purpose
    rating: 4.9,
    prepTime: '20 mins'
  }
];

const DEFAULT_USERS = [
  {
    email: 'user@example.com',
    password: 'password123',
    name: 'John Doe',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, Apt 4B, New York, NY 10001'
  }
];

const DEFAULT_ADMIN = {
  email: 'admin@sliceexpress.com',
  password: 'adminpassword',
  name: 'SliceExpress Admin'
};

export const initDB = () => {
  if (!localStorage.getItem('sliceexpress_pizzas')) {
    localStorage.setItem('sliceexpress_pizzas', JSON.stringify(DEFAULT_PIZZAS));
  }
  if (!localStorage.getItem('sliceexpress_users')) {
    localStorage.setItem('sliceexpress_users', JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem('sliceexpress_orders')) {
    localStorage.setItem('sliceexpress_orders', JSON.stringify([]));
  }
};

// Pizza Inventory Operations
export const getPizzas = () => {
  initDB();
  return JSON.parse(localStorage.getItem('sliceexpress_pizzas'));
};

export const savePizzas = (pizzas) => {
  localStorage.setItem('sliceexpress_pizzas', JSON.stringify(pizzas));
};

export const updatePizzaStock = (pizzaId, newStock) => {
  const pizzas = getPizzas();
  const index = pizzas.findIndex(p => p.id === pizzaId);
  if (index !== -1) {
    pizzas[index].stock = Math.max(0, parseInt(newStock) || 0);
    savePizzas(pizzas);
    return true;
  }
  return false;
};

// User Operations
export const getUsers = () => {
  initDB();
  return JSON.parse(localStorage.getItem('sliceexpress_users'));
};

export const registerUser = (name, email, password, phone = '', address = '') => {
  const users = getUsers();
  const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) return { success: false, message: 'Email already registered.' };
  
  const newUser = { name, email, password, phone, address };
  users.push(newUser);
  localStorage.setItem('sliceexpress_users', JSON.stringify(users));
  
  // Auto login
  setCurrentUser(newUser);
  return { success: true, user: newUser };
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (user) {
    setCurrentUser(user);
    return { success: true, user };
  }
  return { success: false, message: 'Invalid email or password.' };
};

export const adminLogin = (email, password) => {
  if (email.toLowerCase() === DEFAULT_ADMIN.email.toLowerCase() && password === DEFAULT_ADMIN.password) {
    setAdminUser(DEFAULT_ADMIN);
    return { success: true };
  }
  return { success: false, message: 'Invalid admin credentials.' };
};

// Auth session helpers
export const getCurrentUser = () => {
  const u = localStorage.getItem('sliceexpress_current_user');
  return u ? JSON.parse(u) : null;
};

export const setCurrentUser = (user) => {
  localStorage.setItem('sliceexpress_current_user', JSON.stringify(user));
};

export const logoutUser = () => {
  localStorage.removeItem('sliceexpress_current_user');
  localStorage.removeItem('sliceexpress_cart'); // Clear cart on logout
};

export const getAdminUser = () => {
  const a = localStorage.getItem('sliceexpress_admin');
  return a ? JSON.parse(a) : null;
};

export const setAdminUser = (admin) => {
  localStorage.setItem('sliceexpress_admin', JSON.stringify(admin));
};

export const logoutAdmin = () => {
  localStorage.removeItem('sliceexpress_admin');
};

// Cart Operations (tied to localStorage)
export const getCart = () => {
  const c = localStorage.getItem('sliceexpress_cart');
  return c ? JSON.parse(c) : [];
};

export const saveCart = (cart) => {
  localStorage.setItem('sliceexpress_cart', JSON.stringify(cart));
};

// Order Operations
export const getOrders = () => {
  initDB();
  return JSON.parse(localStorage.getItem('sliceexpress_orders'));
};

export const saveOrders = (orders) => {
  localStorage.setItem('sliceexpress_orders', JSON.stringify(orders));
};

export const createOrder = (orderData) => {
  const orders = getOrders();
  
  // Generate random order number e.g. SE-8293
  const orderId = 'SE-' + Math.floor(1000 + Math.random() * 9000);
  
  const newOrder = {
    id: orderId,
    ...orderData,
    status: 'Order Received', // initial status
    timestamp: new Date().toISOString(),
  };
  
  orders.push(newOrder);
  saveOrders(orders);
  
  // Deduct inventory stock for regular menu items in the order
  const pizzas = getPizzas();
  newOrder.items.forEach(item => {
    if (!item.isCustom && item.pizzaId) {
      const index = pizzas.findIndex(p => p.id === item.pizzaId);
      if (index !== -1) {
        pizzas[index].stock = Math.max(0, pizzas[index].stock - item.quantity);
      }
    }
  });
  savePizzas(pizzas);
  
  // Clear cart
  saveCart([]);
  
  return newOrder;
};

export const updateOrderStatus = (orderId, newStatus) => {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    orders[index].status = newStatus;
    saveOrders(orders);
    return true;
  }
  return false;
};
