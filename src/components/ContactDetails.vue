<template>
    <div class="contact-details">
      <h2>Detalles del Contacto</h2>
      <p><strong>First Name:</strong> {{ contact.firstName }}</p>
      <p><strong>Last Name:</strong> {{ contact.lastName }}</p>
      <p><strong>Email:</strong> {{ contact.email }}</p>
  
      <button @click="editContact">Editar</button>
      <button @click="deleteContact">Eliminar</button>
      <button @click="goBack">Volver</button>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      id: { type: String, required: true } // id del contacto que llega desde la ruta
    },
    data() {
      return {
        contact: null
      };
    },
    mounted() {
      // Obtener contactos desde localStorage
      const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
      this.contact = contacts.find(c => c.id === this.id);
  
      if (!this.contact) {
        alert('Contacto no encontrado');
        this.$router.push('/');
      }
    },
    methods: {
      editContact() {
        this.$router.push(`/edit/${this.id}`);
      },
      deleteContact() {
        let contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        contacts = contacts.filter(c => c.id !== this.id);
        localStorage.setItem('contacts', JSON.stringify(contacts));
        this.$router.push('/');
      },
      goBack() {
        this.$router.push('/');
      }
    }
  };
  </script>
