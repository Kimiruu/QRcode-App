import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import "./CustomInput.scss";

function CustomInput({
  value,
  onChange,
  placeholder,
  button = false, // active ou non le bouton
  onButtonClick,
  icon = faArrowRight,
  maxLength = 20, // limite par défaut à 20 caractères
}) {
  return (
    <div className="custom-input">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
      />

      {button && (
        <button
          type="button"
          className="input-button"
          onClick={onButtonClick}
        >
          <FontAwesomeIcon icon={icon} className="input-icon" />
        </button>
      )}
    </div>
  );
}

export default CustomInput;