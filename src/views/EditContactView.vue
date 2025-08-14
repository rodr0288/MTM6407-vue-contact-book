<template>
    <div v-if="contact">
      <h2>Edit Contact</h2>
      <!-- Usamos ContactForm pasando el contacto y la función updateContact -->
      <ContactForm :initial="contact" :onSave="updateContact" />
      <router-link to="/"><button>Back</button></router-link>
    </div>
    <div v-else>
      <p>Contacto no encontrado.</p>
      <router-link to="/"><button>Back to list</button></router-link>
    </div>
  </template>
  
  <script>
  import ContactForm from '../components/ContactForm.vue';
  
  export default {
    components: { ContactForm },
    props: ['id'],
    data() {
      return {
        contact: null
      };
    },
    mounted() {
    
      const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
      this.contact = contacts.find(c => c.id === this.id);
  
      if (!this.contact) {
        console.warn('Contacto no encontrado');
      }
    },
    methods: {
      updateContact(updated) {
      
        let contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        contacts = contacts.map(c => (c.id === updated.id ? updated : c));
        localStorage.setItem('contacts', JSON.stringify(contacts));
  
        this.$router.push(`/contact/${updated.id}`);
      }
    }
  };
  </script>
  