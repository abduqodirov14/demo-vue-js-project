<template>
  <div class="container">
    <!-- OY -->
    <div class="moon"></div>

    <!-- LOGIN -->
    <div class="login-box">
      <h2>Login</h2>

      <div class="field">
        <input v-model="email" type="email" required />
        <label>Enter Email</label>
      </div>

      <div class="field">
        <input v-model="password" type="password" required />
        <label>Enter Password</label>
      </div>

      <button @click="login">Login</button>

      <p>
        Don’t have an account?
        <router-link class="fancy-link" to="/signup">Sign up</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: "LoginPage",
  data() {
    return {
      email: "",
      password: ""
    };
  },
  methods: {
    async login() {
      try {
        const result = await axios.get(
          `http://localhost:3000/user?email=${this.email}&password=${this.password}`
        );

        if (result.status === 200 && result.data.length > 0) {
          localStorage.setItem(
            "user-info",
            JSON.stringify(result.data[0])
          );
          this.$router.push({ name: "HomeView" });
        } else {
          alert("Email yoki parol noto‘g‘ri ❌");
        }

      } catch (error) {
        console.error(error);
        alert("Server bilan muammo ⚠️");
      }
    }
  },
  mounted() {
  const user = localStorage.getItem("user-info");
  if (user) {
    this.$router.push({ name: "HomeView" });
  }
}

};


</script>

<style scoped>
/* RESET */
* {
  box-sizing: border-box;
}

/* BACKGROUND */
.container {
  position: fixed;
  inset: 0;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 80px;
  padding: 40px;
  overflow: hidden;
}

/* OY */
.moon {
  width: 420px;
  height: 420px;
  border-radius: 50%;
  background-image: url("../assets/moon.jpg");
  background-size: cover;
  background-position: center;
  animation: moonRotate 40s linear infinite;
  flex-shrink: 0;
  box-shadow:
    0 0 40px rgba(255,255,255,0.4),
    inset -30px 0 40px rgba(0,0,0,0.6);
}

@keyframes moonRotate {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* LOGIN BOX */
.login-box {
  width: 360px;
  padding: 40px 30px;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(10px);
  border-radius: 14px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.6);
  color: #fff;
  text-align: center;
  z-index: 2;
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
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #aaa;
  font-size: 14px;
  transition: 0.3s;
  pointer-events: none;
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

/* LINKS */
p {
  margin-top: 20px;
  font-size: 14px;
}

.fancy-link {
  color: #00ffd5;
  text-decoration: none;
  position: relative;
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
  transition: transform 0.3s;
}

.fancy-link:hover::after {
  transform: scaleX(1);
}

/* 📱 MOBILE */
@media (max-width: 900px) {
  .container {
    flex-direction: column;
    gap: 40px;
  }

  .moon {
    width: 260px;
    height: 260px;
  }

  .login-box {
    width: 100%;
    max-width: 360px;
  }
}
</style>