import "./Trainers.css";

import TrainerCard from "./TrainerCard";

import trainer1 from "../../assets/images/trainer1.jpg";
import trainer2 from "../../assets/images/trainer2.jpg";
import trainer3 from "../../assets/images/trainer3.jpg";
import trainer4 from "../../assets/images/trainer4.jpg";

function Trainers() {
  return (
    <section className="trainers">

      <div className="trainer-heading">

        <h1>
          OUR <span>TRAINERS</span>
        </h1>

        <p>
          World is committed to making participation
          in the event a harassment free experience
          for everyone.
        </p>

      </div>

      <div className="trainer-container">

        <TrainerCard
          image={trainer1}
          name="GEORGE L MARTIN"
          role="Fitness Instructor"
        />

        <TrainerCard
          image={trainer2}
          name="ANGELA K WILLIAMS"
          role="Ashtanga Yoga"
        />

        <TrainerCard
          image={trainer3}
          name="VICTOR T SHAFFER"
          role="Bodybuilding Coach"
        />

        <TrainerCard
          image={trainer4}
          name="JUDITH D YOUNGBLOOD"
          role="Cardio & Conditioning"
        />

      </div>

    </section>
  );
}

export default Trainers;