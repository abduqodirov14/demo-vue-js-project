<template>
  <router-view/>
  <router-link to="/login">
    <h1>Login</h1>
  </router-link>
  <router-link to="/signup">
    <h1>Sign-up</h1>
  </router-link>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
