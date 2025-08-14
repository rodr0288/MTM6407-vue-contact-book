<template>
    <div>
      <h1>Contact Book</h1>
      <input v-model="search" placeholder="Find Contact..." />
  
      <ul>
        <li v-for="contact in filteredContacts" :key="contact.id">
          <router-link :to="`/contact/${contact.id}`">
            {{ contact.firstName }} {{ contact.lastName }}
          </router-link>
        </li>
      </ul>
  
      <router-link to="/add"><button>Create Contact</button></router-link>
    </div>
  </template>
  
  <script>
  export default {
    name: 'HomeView',
    data() {
      return {
        search: '',
        contacts: []
      };
    },
    mounted() {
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
  