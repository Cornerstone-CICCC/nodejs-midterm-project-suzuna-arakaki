# Farmers Online Shop - Specification

## 1. Feature Overview

### 1.1 Purpose

A full-stack web application where farmers can list and sell their products online, and customers can browse products, place orders, and manage purchases.

The purpose of this product is to provide a simple and realistic online marketplace experience focused on farm products such as vegetables, fruits, eggs, dairy products, rice, flowers, and handmade goods.

This MVP is designed to be built in **10 days**, so the initial scope should stay focused on the core shopping flow.

### 1.2 Target Users

| User            | Use Case                                                         |
| --------------- | ---------------------------------------------------------------- |
| Customer        | Browse products, view product details, add to cart, place orders |
| Farmer / Seller | Add products, edit products, manage stock, view incoming orders  |
| Future Admin    | Monitor users, products, and orders (future scope)               |

### 1.3 Confirmed Scope

| Item               | Decision                                                                 |
| ------------------ | ------------------------------------------------------------------------ |
| Product type       | Farmer products such as vegetables, fruits, eggs, rice, honey, flowers   |
| Auth               | Email + password login                                                   |
| User roles         | `customer` and `farmer`                                                  |
| Core shopping flow | Browse products → view product → add to cart → checkout → place order    |
| Farmer flow        | Add / edit / delete own products, view own orders                        |
| Payment            | MVP can use fake checkout / cash on delivery / manual order confirmation |
| Delivery           | Basic shipping address input                                             |
| Architecture goal  | Clean MVP that can later expand into a larger marketplace                |
| Build duration     | 10 days                                                                  |

### 1.4 Must-have Features vs Good-to-have Features

#### Must-have Features

- User signup
- User login
- User logout
- Role selection (`customer` or `farmer`)
- Product listing page
- Product detail page
- Search / basic filter by category
- Add product (farmer only)
- Edit product (farmer only)
- Delete product (farmer only)
- Shopping cart
- Checkout
- Order placement
- Farmer can view received orders
- Customer can view own orders

#### Good-to-have Features

- Product image upload
- Product stock quantity management
- Category filtering with multiple categories
- Sort by price / newest
- Order status updates
- Ratings / reviews
- Favorite / wishlist
- Farmer profile page
- Dashboard summary cards
- Email notification
- Admin dashboard
- Delivery tracking
- Stripe / real payment integration
- Multi-vendor marketplace improvements

---

## 2. MVP Scope for 10 Days

### 2.1 Realistic 10-Day Goal

The MVP should focus on the minimum complete shopping experience:

1. User can create account and log in
2. Farmer can create and manage products
3. Customer can browse and view products
4. Customer can add items to cart
5. Customer can place an order
6. Farmer can see orders for their products

This is the safest and most realistic build target for a 10-day project.

### 2.2 What to Avoid in MVP

To keep the project realistic, the MVP should avoid:

- Complex payment integration
- Real-time chat
- Advanced analytics
- Multi-address management
- Coupon/discount engine
- Review moderation system
- Shipment tracking integration
- Complex admin permissions

---

## 3. Database Design

### 3.1 ER Diagram

```text
users ───────────────┐
                     ├──── products
                     ├──── orders
                     └──── cart_items

orders ──────────────┐
                     └──── order_items

products ────────────┘
```

Future expansion:

```text
users ───────────────┐
                     ├──── farmer_profiles
                     ├──── products
                     ├──── orders
                     ├──── reviews
                     ├──── favorites
                     └──── addresses

orders ──────────────┐
                     └──── order_items

products ────────────┘
```

---

## 4. Table Definitions

### 4.1 `users` Table

| Column Name     | Type        | NULL     | Default            | Description            |
| --------------- | ----------- | -------- | ------------------ | ---------------------- |
| `id`            | uuid        | NOT NULL | uuid_generate_v4() | PK                     |
| `name`          | varchar     | NOT NULL | -                  | User full name         |
| `email`         | varchar     | NOT NULL | -                  | Unique email           |
| `password_hash` | varchar     | NOT NULL | -                  | Hashed password        |
| `role`          | varchar     | NOT NULL | `'customer'`       | `customer` or `farmer` |
| `created_at`    | timestamptz | NOT NULL | now()              | Created timestamp      |
| `updated_at`    | timestamptz | NOT NULL | now()              | Updated timestamp      |

### 4.2 `products` Table

| Column Name   | Type        | NULL     | Default            | Description                |
| ------------- | ----------- | -------- | ------------------ | -------------------------- |
| `id`          | uuid        | NOT NULL | uuid_generate_v4() | PK                         |
| `farmer_id`   | uuid        | NOT NULL | -                  | FK to users(id)            |
| `name`        | varchar     | NOT NULL | -                  | Product name               |
| `description` | text        | NULL     | -                  | Product description        |
| `price`       | numeric     | NOT NULL | -                  | Product price              |
| `category`    | varchar     | NOT NULL | -                  | Product category           |
| `stock`       | integer     | NOT NULL | `0`                | Available quantity         |
| `image_url`   | varchar     | NULL     | -                  | Optional product image     |
| `is_active`   | boolean     | NOT NULL | `true`             | Whether product is visible |
| `created_at`  | timestamptz | NOT NULL | now()              | Created timestamp          |
| `updated_at`  | timestamptz | NOT NULL | now()              | Updated timestamp          |

### 4.3 `cart_items` Table

| Column Name  | Type        | NULL     | Default            | Description        |
| ------------ | ----------- | -------- | ------------------ | ------------------ |
| `id`         | uuid        | NOT NULL | uuid_generate_v4() | PK                 |
| `user_id`    | uuid        | NOT NULL | -                  | FK to users(id)    |
| `product_id` | uuid        | NOT NULL | -                  | FK to products(id) |
| `quantity`   | integer     | NOT NULL | `1`                | Quantity in cart   |
| `created_at` | timestamptz | NOT NULL | now()              | Created timestamp  |
| `updated_at` | timestamptz | NOT NULL | now()              | Updated timestamp  |

### 4.4 `orders` Table

| Column Name        | Type        | NULL     | Default            | Description                             |
| ------------------ | ----------- | -------- | ------------------ | --------------------------------------- |
| `id`               | uuid        | NOT NULL | uuid_generate_v4() | PK                                      |
| `customer_id`      | uuid        | NOT NULL | -                  | FK to users(id)                         |
| `total_price`      | numeric     | NOT NULL | -                  | Total order amount                      |
| `status`           | varchar     | NOT NULL | `'pending'`        | `pending`, `confirmed`, `shipped`, etc. |
| `shipping_address` | text        | NOT NULL | -                  | Delivery address                        |
| `payment_method`   | varchar     | NOT NULL | `'cod'`            | Example: `cod` / `manual`               |
| `created_at`       | timestamptz | NOT NULL | now()              | Created timestamp                       |
| `updated_at`       | timestamptz | NOT NULL | now()              | Updated timestamp                       |

### 4.5 `order_items` Table

| Column Name    | Type    | NULL     | Default            | Description                        |
| -------------- | ------- | -------- | ------------------ | ---------------------------------- |
| `id`           | uuid    | NOT NULL | uuid_generate_v4() | PK                                 |
| `order_id`     | uuid    | NOT NULL | -                  | FK to orders(id)                   |
| `product_id`   | uuid    | NOT NULL | -                  | FK to products(id)                 |
| `farmer_id`    | uuid    | NOT NULL | -                  | FK to users(id)                    |
| `product_name` | varchar | NOT NULL | -                  | Snapshot of product name           |
| `unit_price`   | numeric | NOT NULL | -                  | Snapshot of price at purchase time |
| `quantity`     | integer | NOT NULL | -                  | Quantity purchased                 |
| `subtotal`     | numeric | NOT NULL | -                  | unit_price \* quantity             |

---

## 5. SQL

```sql
CREATE TABLE public.users (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  name varchar NOT NULL,
  email varchar NOT NULL,
  password_hash varchar NOT NULL,
  role varchar NOT NULL DEFAULT 'customer'
    CHECK (role IN ('customer', 'farmer')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT users_pkey PRIMARY KEY (id),
  CONSTRAINT users_email_key UNIQUE (email)
);

CREATE TABLE public.products (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  farmer_id uuid NOT NULL,
  name varchar NOT NULL,
  description text,
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  category varchar NOT NULL,
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  image_url varchar,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT products_pkey PRIMARY KEY (id),
  CONSTRAINT products_farmer_id_fkey FOREIGN KEY (farmer_id)
    REFERENCES public.users(id) ON DELETE CASCADE
);

CREATE TABLE public.cart_items (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL,
  product_id uuid NOT NULL,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT cart_items_pkey PRIMARY KEY (id),
  CONSTRAINT cart_items_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES public.users(id) ON DELETE CASCADE,
  CONSTRAINT cart_items_product_id_fkey FOREIGN KEY (product_id)
    REFERENCES public.products(id) ON DELETE CASCADE,
  CONSTRAINT cart_items_user_product_key UNIQUE (user_id, product_id)
);

CREATE TABLE public.orders (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  customer_id uuid NOT NULL,
  total_price numeric(10,2) NOT NULL CHECK (total_price >= 0),
  status varchar NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled')),
  shipping_address text NOT NULL,
  payment_method varchar NOT NULL DEFAULT 'cod',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT orders_pkey PRIMARY KEY (id),
  CONSTRAINT orders_customer_id_fkey FOREIGN KEY (customer_id)
    REFERENCES public.users(id) ON DELETE CASCADE
);

CREATE TABLE public.order_items (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  order_id uuid NOT NULL,
  product_id uuid NOT NULL,
  farmer_id uuid NOT NULL,
  product_name varchar NOT NULL,
  unit_price numeric(10,2) NOT NULL CHECK (unit_price >= 0),
  quantity integer NOT NULL CHECK (quantity > 0),
  subtotal numeric(10,2) NOT NULL CHECK (subtotal >= 0),

  CONSTRAINT order_items_pkey PRIMARY KEY (id),
  CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id)
    REFERENCES public.orders(id) ON DELETE CASCADE,
  CONSTRAINT order_items_product_id_fkey FOREIGN KEY (product_id)
    REFERENCES public.products(id),
  CONSTRAINT order_items_farmer_id_fkey FOREIGN KEY (farmer_id)
    REFERENCES public.users(id)
);

-- Indexes
CREATE INDEX idx_products_farmer_id ON public.products (farmer_id);
CREATE INDEX idx_products_category ON public.products (category);
CREATE INDEX idx_products_is_active ON public.products (is_active);
CREATE INDEX idx_cart_items_user_id ON public.cart_items (user_id);
CREATE INDEX idx_orders_customer_id ON public.orders (customer_id);
CREATE INDEX idx_orders_status ON public.orders (status);
CREATE INDEX idx_order_items_order_id ON public.order_items (order_id);
CREATE INDEX idx_order_items_farmer_id ON public.order_items (farmer_id);
```

---

## 6. Constraints

| Constraint | Content                                                                   |
| ---------- | ------------------------------------------------------------------------- |
| PK         | `users.id`, `products.id`, `cart_items.id`, `orders.id`, `order_items.id` |
| FK         | `products.farmer_id` → `users.id`                                         |
| FK         | `cart_items.user_id` → `users.id`                                         |
| FK         | `cart_items.product_id` → `products.id`                                   |
| FK         | `orders.customer_id` → `users.id`                                         |
| FK         | `order_items.order_id` → `orders.id`                                      |
| FK         | `order_items.product_id` → `products.id`                                  |
| FK         | `order_items.farmer_id` → `users.id`                                      |
| UNIQUE     | `users.email`                                                             |
| UNIQUE     | `cart_items(user_id, product_id)`                                         |
| CHECK      | `role IN ('customer', 'farmer')`                                          |
| CHECK      | `stock >= 0`, `price >= 0`, `quantity > 0`                                |
| CHECK      | valid order `status` values                                               |

---

## 7. Design Decisions

| Decision                           | Reason                                                          |
| ---------------------------------- | --------------------------------------------------------------- |
| Separate `users` and `products`    | Clear ownership between seller and item                         |
| Store `role` in `users`            | Simple MVP role management                                      |
| Use `order_items` snapshots        | Product info should remain stable even if product later changes |
| Keep `category` as a string in MVP | Faster than creating a separate categories table                |
| Allow `image_url` as optional      | Makes MVP easier; image upload can come later                   |
| Use `cart_items` table             | Clean cart persistence across sessions                          |
| Use manual / COD payment for MVP   | Avoid payment gateway complexity in 10-day project              |
| Include `stock` from beginning     | Useful for product quantity control                             |

---

## 8. Screen Specifications (Frontend)

### 8.1 Signup Page (`/signup`)

**Features:**

- Name input
- Email input
- Password input
- Role selection (`customer` or `farmer`)
- Submit signup form
- Redirect to login or dashboard after success

---

### 8.2 Login Page (`/login`)

**Features:**

- Email input
- Password input
- Authenticate user
- Redirect based on role or to shared homepage
- Show login failure message

---

### 8.3 Home / Product Listing Page (`/products`)

**Features:**

- Show all active products
- Product card with:
  - name
  - price
  - category
  - seller/farmer name
  - image (optional)
- Search by name
- Filter by category
- Navigate to product details

**Possible layout:**

```text
┌──────────────────────────────────────────────────────────┐
│ Farmers Market                         [Cart] [Login]    │
├──────────────────────────────────────────────────────────┤
│ Search [______________]  Category [All ▼]               │
├──────────────────────────────────────────────────────────┤
│ [Product Card]   [Product Card]   [Product Card]        │
│ [Product Card]   [Product Card]   [Product Card]        │
└──────────────────────────────────────────────────────────┘
```

---

### 8.4 Product Detail Page (`/products/:id`)

**Features:**

- Product image
- Product name
- Price
- Description
- Category
- Available stock
- Farmer name
- Add to cart button
- Quantity selector

---

### 8.5 Cart Page (`/cart`)

**Features:**

- Show products added to cart
- Update quantity
- Remove item
- Show subtotal and total
- Proceed to checkout button

---

### 8.6 Checkout Page (`/checkout`)

**Features:**

- Shipping address form
- Payment method selection
- Order summary
- Place order button

---

### 8.7 Customer Orders Page (`/orders`)

**Features:**

- Show current user’s orders
- Display order status
- View order details

---

### 8.8 Farmer Dashboard (`/farmer/products`)

**Features:**

- Show products owned by logged-in farmer
- Add product button
- Edit product
- Delete product
- Show stock and price

---

### 8.9 Farmer Orders Page (`/farmer/orders`)

**Features:**

- Show orders containing the farmer’s products
- View purchased items
- View customer shipping info
- Optional: update order status

---

## 9. Authentication Specification

### 9.1 Auth Flow

**Signup Flow**

1. User submits name, email, password, role
2. Backend validates input
3. Backend checks duplicate email
4. Password is hashed
5. User is inserted into database
6. User is redirected to login or auto-login

**Login Flow**

1. User submits email and password
2. Backend checks credentials
3. Password hash is verified
4. Auth token/session is created
5. HTTP-only cookie is set
6. Frontend restores authenticated state

**Logout Flow**

1. Frontend calls logout endpoint
2. Backend clears cookie/session
3. Frontend clears user state
4. Redirect to public page

### 9.2 Auth Decisions

| Decision                      | Reason                                         |
| ----------------------------- | ---------------------------------------------- |
| HTTP-only cookie auth         | Safer than storing token in localStorage       |
| Role stored on user           | Easy authorization for MVP                     |
| Backend derives user identity | Prevents trusting role or userId from frontend |
| Password hashing with bcrypt  | Standard security practice                     |

---

## 10. API Specification

### 10.1 Auth Routes

| Method | Route              | Description                    |
| ------ | ------------------ | ------------------------------ |
| POST   | `/api/auth/signup` | Register user                  |
| POST   | `/api/auth/login`  | Login user                     |
| POST   | `/api/auth/logout` | Logout user                    |
| GET    | `/api/auth/me`     | Get current authenticated user |

### 10.2 Product Routes

| Method | Route               | Description                      |
| ------ | ------------------- | -------------------------------- |
| GET    | `/api/products`     | Get all active products          |
| GET    | `/api/products/:id` | Get single product               |
| POST   | `/api/products`     | Create product (farmer only)     |
| PATCH  | `/api/products/:id` | Update own product (farmer only) |
| DELETE | `/api/products/:id` | Delete own product (farmer only) |

### 10.3 Cart Routes

| Method | Route                 | Description               |
| ------ | --------------------- | ------------------------- |
| GET    | `/api/cart`           | Get current user cart     |
| POST   | `/api/cart/items`     | Add item to cart          |
| PATCH  | `/api/cart/items/:id` | Update cart item quantity |
| DELETE | `/api/cart/items/:id` | Remove item from cart     |

### 10.4 Order Routes

| Method | Route                    | Description                                  |
| ------ | ------------------------ | -------------------------------------------- |
| POST   | `/api/orders`            | Create order from current cart               |
| GET    | `/api/orders`            | Get current customer’s orders                |
| GET    | `/api/orders/:id`        | Get order details                            |
| GET    | `/api/farmer/orders`     | Get orders related to logged-in farmer       |
| PATCH  | `/api/orders/:id/status` | Update order status (optional / farmer only) |

---

## 11. Example Request / Response

### 11.1 Create Product Request

```json
{
  "name": "Organic Tomatoes",
  "description": "Fresh tomatoes directly from local farm",
  "price": 5.99,
  "category": "vegetables",
  "stock": 20,
  "imageUrl": "https://example.com/tomato.jpg"
}
```

### 11.2 Product Response

```json
{
  "id": "uuid-here",
  "farmerId": "farmer-uuid-here",
  "name": "Organic Tomatoes",
  "description": "Fresh tomatoes directly from local farm",
  "price": 5.99,
  "category": "vegetables",
  "stock": 20,
  "imageUrl": "https://example.com/tomato.jpg",
  "isActive": true,
  "createdAt": "2026-03-17T10:00:00.000Z",
  "updatedAt": "2026-03-17T10:00:00.000Z"
}
```

### 11.3 Create Order Request

```json
{
  "shippingAddress": "123 Main Street, Vancouver, BC",
  "paymentMethod": "cod"
}
```

---

## 12. Validation Rules

### 12.1 Signup Validation

| Field    | Rule                           |
| -------- | ------------------------------ |
| name     | required                       |
| email    | required, valid format, unique |
| password | required, minimum length       |
| role     | must be `customer` or `farmer` |

### 12.2 Product Validation

| Field       | Rule                    |
| ----------- | ----------------------- |
| name        | required                |
| price       | required, numeric, >= 0 |
| category    | required                |
| stock       | required, integer, >= 0 |
| description | optional                |
| image_url   | optional                |

### 12.3 Cart Validation

| Field      | Rule                   |
| ---------- | ---------------------- |
| product_id | required               |
| quantity   | required, integer, > 0 |

### 12.4 Order Validation

| Field            | Rule              |
| ---------------- | ----------------- |
| shipping_address | required          |
| payment_method   | required          |
| cart             | must not be empty |

---

## 13. Permission Design

### 13.1 Current MVP Permissions

| Action                              | Customer | Farmer |
| ----------------------------------- | -------- | ------ |
| Sign up / login                     | ○        | ○      |
| Browse products                     | ○        | ○      |
| Add to cart                         | ○        | ○      |
| Place order                         | ○        | ○      |
| View own orders                     | ○        | ○      |
| Create product                      | ×        | ○      |
| Edit own product                    | ×        | ○      |
| Delete own product                  | ×        | ○      |
| View farmer-related incoming orders | ×        | ○      |
| Edit another farmer’s product       | ×        | ×      |

### 13.2 Rule

All product management must be scoped by authenticated farmer id.

Correct pattern:

- Find product where `id = :productId` AND `farmer_id = currentUser.id`

Not:

- Find product by `id` only

---

## 14. Frontend Structure

### 14.1 Recommended Folder Structure

```text
client/
  src/
    app/
      router/
      providers/
    features/
      auth/
      products/
      cart/
      orders/
      farmer/
    components/
      ui/
      layout/
    lib/
    styles/
    main.tsx
    App.tsx
```

### 14.2 Feature Breakdown

| Feature  | Responsibility                                     |
| -------- | -------------------------------------------------- |
| auth     | signup, login, logout, current user                |
| products | product list, product detail, search/filter        |
| cart     | add/remove/update cart items                       |
| orders   | customer orders, checkout                          |
| farmer   | farmer product management, farmer order management |

---

## 15. Backend Structure

### 15.1 Recommended Folder Structure

```text
server/
  src/
    config/
    modules/
      auth/
      products/
      cart/
      orders/
      users/
    middleware/
    utils/
    app.ts
    server.ts
```

### 15.2 Layer Responsibilities

| Layer      | Responsibility                        |
| ---------- | ------------------------------------- |
| routes     | Define endpoints and middleware chain |
| controller | Handle request and response           |
| service    | Business logic                        |
| repository | Database operations                   |
| middleware | Auth, validation, error handling      |

---

## 16. Implementation Order

### 16.1 Day-by-Day Suggestion for 10 Days

#### Day 1

- Finalize scope
- Decide tech stack
- Create project structure
- Set up backend and frontend

#### Day 2

- Design database schema
- Create tables
- Set up DB connection
- Add seed data

#### Day 3

- Implement signup/login/logout
- Auth middleware
- Protected route setup

#### Day 4

- Implement product backend CRUD
- Farmer-only product permissions

#### Day 5

- Build product listing page
- Build product detail page
- Search and filter basics

#### Day 6

- Implement cart backend + frontend
- Add/remove/update cart items

#### Day 7

- Implement checkout and order creation
- Save order and order items

#### Day 8

- Build customer orders page
- Build farmer products page
- Build farmer orders page

#### Day 9

- Validation improvements
- Error handling
- UI cleanup
- Loading states

#### Day 10

- Final polish
- Test full flow
- Fix bugs
- Prepare demo / README / screenshots

---

## 17. Tech Stack Suggestion

### 17.1 Recommended Stack

**Frontend**

- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Router
- Axios or fetch

**Backend**

- Node.js
- Express
- TypeScript

**Database**

- PostgreSQL

**Auth**

- JWT + HTTP-only cookie
  or
- Session-based auth

**Optional**

- Cloudinary / Supabase Storage for images
- Zod for validation

### 17.2 Why This Stack

| Tool       | Reason                                               |
| ---------- | ---------------------------------------------------- |
| React      | Fast to build and common for frontend learning       |
| TypeScript | Better code safety and maintainability               |
| Tailwind   | Faster UI development during short project deadline  |
| Express    | Simple backend for CRUD and auth                     |
| PostgreSQL | Strong relational database for products/orders/users |
| shadcn/ui  | Speeds up UI building without losing flexibility     |

---

## 18. Future Expansion Notes

### 18.1 Future Features

This app can later expand into:

- Real online payments
- Admin panel
- Vendor verification
- Product reviews
- Delivery tracking
- Marketplace commissions
- Promo codes
- Advanced farmer storefront pages
- Order analytics
- Chat between customer and farmer

### 18.2 Forward-Compatible Decisions

| Decision                       | Future Benefit                       |
| ------------------------------ | ------------------------------------ |
| Role-based user model          | Easier to add admin later            |
| Separate order and order_items | Supports multiple products per order |
| Product ownership by farmer    | Enables multi-vendor marketplace     |
| Cart table                     | Makes future cart persistence easier |
| Structured module architecture | Easier feature expansion             |

---

## 19. Final Product Definition

A full-stack online shop where farmers can sell their products and customers can browse, add to cart, and place orders.

This MVP is intentionally scoped for a **10-day build**, focusing on the essential product, cart, order, and farmer management flows while keeping the architecture clean enough for future marketplace expansion.

---

## 20. Final Priority Summary

### Must-have for 10-day MVP

- Signup / login / logout
- Customer and farmer roles
- Product CRUD for farmers
- Product browsing for customers
- Product details page
- Cart
- Checkout
- Order creation
- Customer order history
- Farmer order view

### Good-to-have after MVP

- Image upload
- Order status update UI
- Sort by price / newest
- Favorite products
- Reviews
- Dashboard analytics
- Real payment integration
- Admin features

---

**Last Updated**: 2026-03-17
