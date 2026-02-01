import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("products", "routes/ProductsPage.tsx"),
  route("about", "routes/AboutPage.tsx"),
  route("contact", "routes/ContactPage.tsx"),
  route("product/:id", "routes/ProductDetailPage.tsx"),
  route("cart", "routes/CartPage.tsx"),
  route("checkout", "routes/CheckoutPage.tsx"),
  route("admin", "routes/AdminDashboard.tsx")
] satisfies RouteConfig;
