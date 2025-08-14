<template>
    <div v-if="contact">
      <h2>{{ contact.firstName }} {{ contact.lastName }}</h2>
      <p>Email: {{ contact.email }}</p>
      <router-link :to="`/edit/${contact.id}`"><button>Edit</button></router-link>
      <button @click="deleteContact">Delete</button>
    </div>
    <div v-else>
      <p>Contacto no encontrado.</p>
      <router-link to="/"><button>Back to list</button></router-link>
    </div>
  </template>
  
  <script>
  export default {
    props: ['id'],
    data() {
      return { contact: null };
    },
    mounted() {
      const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
      this.contact = contacts.find(c => c.id === this.id);
    },
    methods: {
      deleteContact() {
        let contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        contacts = contacts.filter(c => c.id !== this.contact.id);
        localStorage.setItem('contacts', JSON.stringify(contacts));
        this.$router.push('/');
      }
    }
  };
  </script>
  