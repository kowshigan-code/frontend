function Register() {
  return (
    <div style={{ padding: '20px', maxWidth: '320px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h2>Register</h2>
      <form>


        <div style={{ marginBottom: '12px' }}>
          <label htmlFor="reg-name" style={{ display: 'block', marginBottom: '4px' }}>
            Name
          </label>
          <input
            id="reg-name"
            type="text"
            name="name"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>



        <div style={{ marginBottom: '12px' }}>
          <label htmlFor="reg-email" style={{ display: 'block', marginBottom: '4px' }}>
            Email
          </label>
          <input
            id="reg-email"
            type="text"
            name="email"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>



        <div style={{ marginBottom: '12px' }}>
          <label htmlFor="reg-password" style={{ display: 'block', marginBottom: '4px' }}>
            Password
          </label>
          <input
            id="reg-password"
            type="text"
            name="password"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>



        <button
          type="submit"
          style={{ width: '100%', padding: '10px', cursor: 'pointer' }}
        >
          Register
        </button>

        
      </form>
    </div>
  );
}

export default Register;