function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">

      <div className="feature-icon">
        {icon}
      </div>
      <div className="feature-content">

      <h2>{title}</h2>

      <p>{description}</p>
      </div>


    </div>
  );
}

export default FeatureCard;