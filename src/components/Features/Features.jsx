import "./Features.css";

import FeatureCard from "./FeatureCard";

import {
  TbBarbell,
  TbBike,
  TbHeartbeat,
  TbStretching,
} from "react-icons/tb";

function Features() {
  return (
    <section className="features">

      <div className="features-container">

        <FeatureCard
          icon={<TbBarbell />}
          title="TONS OF EQUIPMENT"
          description="We have heap of fun piece of equipment to build down every inch of your body and from boom."
        />

        <FeatureCard
          icon={<TbBike />}
          title="ROWS OF CARDIO"
          description="On the insert tab the galleries include items that are designed to coordinate with document."
        />

        <FeatureCard
          icon={<TbHeartbeat />}
          title="HEART PUMPING"
          description="When you can use these galleries to insert tables headers footers lists cover pages."
        />

        <FeatureCard
          icon={<TbStretching />}
          title="TONS OF EQUIPMENT"
          description="They also coordinate with your look current coordinate document look current document."
        />

      </div>

    </section>
  );
}

export default Features;