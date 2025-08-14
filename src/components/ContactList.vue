<template>
    <div>
      <h2>Contact List</h2>
  
      <!-- Input para filtrar -->
      <input v-model="search" placeholder="Buscar por nombre o apellido" />
  
      <!-- Botón para agregar nuevo contacto -->
    
  
      <!-- Lista filtrada y ordenada -->
      <ul>
        <li v-for="contact in filteredContacts" :key="contact.id">
          <router-link :to="`/contact/${contact.id}`">
            {{ contact.firstName }} {{ contact.lastName }}
          </router-link>
        </li>
      </ul>
      <router-link to="/add"><button>New Contact</button></router-link>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        search: '',
        contacts: []
      };
    },
    mounted() {
      // Cargamos contactos y los ordenamos por apellido
      this.contacts = JSON.parse(localStorage.getItem('contacts') || '[]')
        .sort((a, b) => a.lastName.localeCompare(b.lastName));
    },
    computed: {
  filteredContacts() {
    const term = this.search.toLowerCase();
    return this.contacts
      .filter(c =>
        c.firstName.toLowerCase().includes(term) ||
        c.lastName.toLowerCase().includes(term)
      )
      .sort((a, b) => a.lastName.toLowerCase().localeCompare(b.lastName.toLowerCase()));
  }
}

  };
  </script>
