<!-- src/views/AddContactView.vue -->
<template>
    <div>
      <h2>Add Contact</h2>
      <ContactForm :initial="newContact" :onSave="addContact" submitText="Save" />
      <router-link to="/contacts"><button>Back</button></router-link>
    </div>
  </template>
  
  <script>
  import ContactForm from '../components/ContactForm.vue';
  
  export default {
    name: 'AddContactView',
    components: { ContactForm },
    data() {
      return {
        newContact: { id: '', firstName: '', lastName: '', email: '' }
      };
    },
    methods: {
      addContact(contact) {
        contact.id = Date.now().toString();
        const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        contacts.push(contact);
        localStorage.setItem('contacts', JSON.stringify(contacts));
        this.$router.push(`/contact/${contact.id}`);
      }
    }
  };
  </script>
  