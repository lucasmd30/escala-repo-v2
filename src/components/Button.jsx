import { Link } from 'react-router'

export default function Button({ label, color, link, action }) {
  let buttonColorClasses = ''
  if (color === 'primary') {
    buttonColorClasses = 'bg-escala text-white hover:opacity-90'
  } else if (color === 'secondary') {
    buttonColorClasses = 'border border-neutral-300 bg-white hover:border-neutral-800'
  } else {
    throw 'Button must have either primary or secondary color'
  }

  const buttonClasses = buttonColorClasses + ' px-4 py-2 text-center'

  if (link) {
    return <Link to={link} className={buttonClasses}>{label}</Link>
  } else if (action) {
    return <button onClick={action} className={buttonClasses}>{label}</button>
  } else {
    throw 'Button must have either link or action property defined'
  }
}
