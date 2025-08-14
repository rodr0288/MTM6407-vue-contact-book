<template>
    <form @submit.prevent="handleSubmit" class="contact-form">
    <label>First Name:</label>
    <input v-model="form.firstName" required class="input-field">
  
    <label>Last Name:</label>
    <input v-model="form.lastName" required class="input-field">
  
    <label>Email:</label>
    <input v-model="form.email" type="email" required class="input-field">
  
    <button type="submit" class="btn-save">Save</button>
  </form>
  
    </template>
    
    <script>
    export default {
      props: {
        initial: { type: Object, required: true },
        onSave: { type: Function, required: true }
      },
      data() {
        return {
          form: { ...this.initial }
        };
      },
      methods: {
        handleSubmit() {
          this.onSave(this.form);
        }
      }
    };
    </script>
    