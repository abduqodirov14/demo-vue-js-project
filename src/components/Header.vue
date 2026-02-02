<template>
  <header class="header">
    <div class="left">
      <img src="../assets/logoresto.svg" class="logo" />
      <span class="title">Resto Admin</span>
    </div>

    <nav class="center">
      <router-link to="/" class="link" active-class="active">
        Home
      </router-link>
      <router-link to="/add-restaurant" class="link" active-class="active">
        Add
      </router-link>
      <router-link to="/update-restaurant" class="link" active-class="active">
        Update
      </router-link>
    </nav>

    <div class="right" @click="toggle">
      <div class="avatar">A</div>

      <div v-if="open" class="dropdown">
        <button @click.stop="logout">Logout</button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "HeaderPage",
  data() {
    return {
      open: false
    };
  },
  methods: {
    toggle() {
      this.open = !this.open;
    },
    logout() {
      localStorage.removeItem("token");
      this.$router.push("/login");
    }
  }
};
</script>

<style scoped>
/* ===== ROOT ===== */
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  height: 64px;
  padding: 0 32px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  backdrop-filter: blur(14px);
  background: rgba(15, 15, 25, 0.65);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

/* ===== LEFT ===== */
.left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo {
  height: 34px;
}

.title {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
}

/* ===== CENTER ===== */
.center {
  display: flex;
  gap: 28px;
}

.link {
  position: relative;
  color: #cbd5e1;
  text-decoration: none;
  font-weight: 500;
  padding-bottom: 4px;
  transition: color 0.25s ease;
}

.link:hover {
  color: #fff;
}

.link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 0%;
  height: 2px;
  background: linear-gradient(90deg, #6366f1, #a855f7);
  transition: width 0.25s ease;
}

.link:hover::after,
.active::after {
  width: 100%;
}

.active {
  color: #fff;
}

/* ===== RIGHT ===== */
.right {
  position: relative;
  cursor: pointer;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 600;
}

/* ===== DROPDOWN ===== */
.dropdown {
  position: absolute;
  right: 0;
  top: 48px;
  min-width: 140px;
  padding: 8px;
  border-radius: 10px;

  background: rgba(30, 30, 50, 0.9);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.dropdown button {
  width: 100%;
  background: transparent;
  border: none;
  color: #fff;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
}

.dropdown button:hover {
  background: rgba(255, 255, 255, 0.1);
}

/* ===== MOBILE ===== */
@media (max-width: 768px) {
  .center {
    display: none;
  }
}
</style>
