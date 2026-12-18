export default function MessageBanner({ content, type }) {
  let bannerColorClasses = ''
  if (type === 'warning') {
    bannerColorClasses = 'border-amber-500 bg-amber-100'
  } else if (type === 'info') {
    bannerColorClasses = 'border-green-600 bg-green-100'
  } else if (type === 'error') {
    bannerColorClasses = 'border-escala bg-red-100 text-escala'
  } else {
    throw 'Banner must be either warning, info or error'
  }

  const bannerClasses = bannerColorClasses + ' mb-4 border p-2'

  return <p className={bannerClasses}>{content}</p>
}
