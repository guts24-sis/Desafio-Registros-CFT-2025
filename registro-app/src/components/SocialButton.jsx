const SocialButton = ({ icon }) => {
return (
    <button className="btn btn-outline-secondary rounded-circle">
    <i className={icon}></i>
    </button>
);
};

export default SocialButton;