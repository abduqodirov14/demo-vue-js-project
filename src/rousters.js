import { createRouter, createWebHistory } from "vue-router";
import SignUp from "./components/Signup.vue";
import LoginPage from "./components/LoginPage.vue";

const routes = [
  {
    path: "/signup",
    name: "SignUp",
    component: SignUp,
  },
  {
    path: "/login",
    name: 'LoginPage',
    component: LoginPage,
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
