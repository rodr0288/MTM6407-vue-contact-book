import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AddContactView from '../views/AddContactView.vue';
import ContactDetailView from '../views/ContactDetailView.vue';
import EditContactView from '../views/EditContactView.vue';

const routes = [
  {
    path: '/',
    redirect: '/contacts' // ruta por defecto
  },
  {
    path: '/contacts',
    name: 'contacts',
    component: HomeView
  },
  {
    path: '/contact/:id',
    name: 'contact-detail',
    component: ContactDetailView,
    props: true
  },
  {
    path: '/edit/:id',
    name: 'edit-contact',
    component: EditContactView,
    props: true
  },
  {
    path: '/add',
    name: 'add-contact',
    component: AddContactView
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/contacts' // redirige cualquier ruta no encontrada
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
