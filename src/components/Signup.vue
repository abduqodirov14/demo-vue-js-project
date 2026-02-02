<template>
  <div class="container">
    <div class="login-box">

      <h2>Sign Up</h2>

      <div class="field">
        <input v-model="name" type="text" required />
        <label>Enter Name</label>
      </div>

      <div class="field">
        <input v-model="email" type="email" required />
        <label>Enter Email</label>
      </div>

      <div class="field">
        <input v-model="password" type="password" required />
        <label>Enter Password</label>
      </div>

      <button @click="signUp">Sign Up</button>

     <p>
  Already have an account?
  <router-link class="fancy-link" to="/login">Login</router-link>
</p>


    </div>
  </div>
</template>
<script>
export default {
  name: 'SignUpPage',
  data() {
    return {
      name: '',
      email: '',
      password: ''
    }
  },
  methods: {
    signUp() {
      console.log(this.name, this.email, this.password);
    }
  }
}
</script>
<style>
html, body {
  width: 100%;
  height: 100%;
  margin: 0;
}

/* BACKGROUND */
.container {
  position: fixed;
  inset: 0;
  background: url("../assets/bg.png") center / 130% no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: bgMove 25s ease-in-out infinite alternate;
}

@keyframes bgMove {
  from { background-position: left center; }
  to   { background-position: right center; }
}

/* CARD */
.login-box {
  width: 360px;
  padding: 40px 30px;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.5);
  color: #fff;
  text-align: center;
}

.login-box h2 {
  margin-bottom: 30px;
  font-size: 28px;
}

/* INPUT */
.field {
  position: relative;
  margin-bottom: 25px;
}

.field input {
  width: 100%;
  padding: 12px 10px;
  background: transparent;
  border: none;
  border-bottom: 2px solid #aaa;
  color: #fff;
  font-size: 16px;
  outline: none;
}

.field label {
  position: absolute;
  top: 50%;
  left: 10px;
  color: #aaa;
  font-size: 14px;
  pointer-events: none;
  transform: translateY(-50%);
  transition: 0.3s;
}

.field input:focus + label,
.field input:valid + label {
  top: -8px;
  font-size: 12px;
  color: #00ffd5;
}

/* BUTTON */
button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 25px;
  background: linear-gradient(135deg, #00ffd5, #00b3ff);
  color: #000;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,255,213,0.4);
}

/* TEXT */
p {
  margin-top: 20px;
  font-size: 14px;
}



.fancy-link {
  position: relative;
  color: #00ffd5;
  text-decoration: none;
}

.fancy-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 100%;
  height: 2px;
  background: #00ffd5;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}

.fancy-link:hover::after {
  transform: scaleX(1);
}

</style>