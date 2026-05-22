import SocialIcons from "../Common/SocialIcons";

function TrainerCard({ image, name, role }) {
  return (
    <div className="trainer-card">

      <div className="trainer-image">

        <img src={image} alt={name} />

        <SocialIcons />

      </div>

      <div className="trainer-content">

        <h2>{name}</h2>

        <p>{role}</p>

      </div>

    </div>
  );
}

export default TrainerCard;