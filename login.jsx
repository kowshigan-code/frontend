function Login() {
  return (
    <div style={{ padding: '20px', maxWidth: '320px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h2>Login</h2>
      <form>

        
        <div style={{ marginBottom: '12px' }}>
          <label htmlFor="login-email" style={{ display: 'block', marginBottom: '4px' }}>
            Email
          </label>
          <input
            id="login-email"
            type="text"
            name="email"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>



        <div style={{ marginBottom: '12px' }}>
          <label htmlFor="login-password" style={{ display: 'block', marginBottom: '4px' }}>
            Password
          </label>
          <input
            id="login-password"
            type="text"
            name="password"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>



        <button
          type="submit"
          style={{ width: '100%', padding: '10px', cursor: 'pointer' }}
        >
          Login
        </button>


      </form>
    </div>
  );
}

export default Login;