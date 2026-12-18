
function ProfileInfo({ user }) {
  return (
    <section className="profile-card">

      <div className="profile-header">

        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h2>Bienvenido, {user.name}</h2>
          <p>Información personal</p>
        </div>

      </div>

      <div className="profile-grid">

        <div className="profile-group">

          <label>Nombre completo</label>

          <p className="profile-value">
            {user.name}
          </p>

        </div>

        <div className="profile-group">

          <label>Correo electrónico</label>

          <p className="profile-value">
            {user.email}
          </p>

        </div>

      </div>

    </section>
  );
}

export default ProfileInfo;
