import profile from "../assets/Ellipse 114@2x.jpg";

const Account = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <section className="account">
      <div className="row row-card">
        <div className="col heading-col">
          <h2 className="heading">Account Settings</h2>
        </div>
        <div className="col">
          <div className="account-card">
            <div className="profile-row">
              <div className="profile-img">
                <img src={profile} alt="profile" />
                <div className="camera">📷</div>
              </div>

              <div className="profile-info">
                <h3>{user?.name}</h3>
                <p>{user?.email}</p>
              </div>
            </div>

            <p className="desc">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
              Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
              Erat, Sed Diam
            </p>
          </div>
          <div className="divider"></div>
        </div>
        <div className="bottom-divider"></div>
      </div>
    </section>
  );
};

export default Account;
