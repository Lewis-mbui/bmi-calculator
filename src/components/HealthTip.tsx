interface Props {
  icon: string;
  title: string;
  text: string;
}

const HealthTip = ({ icon, title, text }: Props) => {
  return (
    <li className="tip">
      <img src={icon} alt="" />
      <div className="tip__content">
        <h2 className="small">{title}</h2>
        <p className="tip__text">{text}</p>
      </div>
    </li>
  )
}

export default HealthTip