interface Props {
  icon: string;
  title: string;
  text: string;
}

const LimitationCard = ({ icon, title, text }: Props) => {
  return (
    <div className="limitation">
      <div className="limitation__header">
        <img src={icon} alt="" />
        <h3>{title}</h3>
      </div>
      <p className="limitation__text">{text}</p>
    </div>
  )
}

export default LimitationCard