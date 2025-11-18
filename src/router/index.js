import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import LoginPage from '../views/LoginPage.vue'
import SignUp from '../views/SignUp.vue'
import WelcomePage from '../views/WelcomePage.vue'
import AuthService from '../services/AuthService'
import UsersPage from '../views/UsersPage.vue'
import AircraftView from '@/views/AircraftView.vue'
import CategoriesView from '@/views/CategoriesView.vue'
import RolesPage from '@/views/RolesPage.vue'
import FavoritesView from '@/views/FavoritesView.vue'
import ContactPage from '@/views/ContactPage.vue'
import DashboardView from '@/views/DashboardView.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about-us',
      name: 'about',
      component: AboutView,
    },
    
    {
      path: '/categorie',
      name: 'categories',
      component: CategoriesView ,
    },

    {
      path: '/roles',
      name: 'roles',
      component: RolesPage,
    },

    {
      path: '/favorites',
      name: 'favorites',
      component: FavoritesView,
    },

    {
      path: '/aircraft-view',
      name: 'aircraft',
      component: AircraftView,
    },

    {
      path: '/contact-page',
      name: 'contact',
      component: ContactPage,
    },

    {
      path: '/dashboard',
      name: 'dashboard',
      component:DashboardView,
    },

    {
      path: '/login',
      name: 'LoginPage',
      component: LoginPage,
    },
    {
      path: '/sign-up',
      name: 'SignUp',
      component: SignUp,
    },
    {
      path: '/welcome',
      name: 'Welcome',
      component: WelcomePage,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/users',
      name: 'UsersPage',
      component: UsersPage,
      // meta: {
      //   requiresAuth: true,
      //   requiredAbility: ['admin', 'editor', 'user'],
      // },
    },
    
  ],
})

router.beforeEach((to, from, next) => {
  // const publicPages = ['/', '/login', '/sign-up', '/about-us', '/test'];
  // const authRequired = !publicPages.includes(to.path);
  const loggedIn = AuthService.isLoggedIn()

  // if(!loggedIn && authRequired){
  //   return next('/login');
  // }

  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (!loggedIn) {
      return next('/login')
    }
    if (to.meta.requiredAbility && !AuthService.hasAbility(to.meta.requiredAbility)) {
      return next('/welcome')
    }
  }
  next()
})

export default router
