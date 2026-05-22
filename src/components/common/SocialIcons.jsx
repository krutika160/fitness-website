import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

import "./SocialIcons.css";

function SocialIcons() {
  return (
    <div className="t-social-icons">

      <a href="#">
        <FaFacebookF />
      </a>

      <a href="#">
        <FaTwitter />
      </a>

      <a href="#">
        <FaLinkedinIn />
      </a>

    </div>
  );
}

export default SocialIcons;