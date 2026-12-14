import Reveal from './Reveal'

export default function SectionHeading({ title, text, align = 'left', light = false }) {
  const center = align === 'center'
  return (
    <Reveal className={`marcellus-regular mb-8 sm:mb-12 ${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      <h2 className={`text-[clamp(1.75rem,4.4vw,3.5rem)] leading-[1.1] ${light ? 'text-white' : 'text-black'}`}>{title}</h2>
      {text && (
        <p className={`mt-4 font-serif text-sm leading-[1.7] sm:text-base ${light ? 'text-slate-200' : 'text-gray-500'}`}>
          {text}
        </p>
      )}
    </Reveal>
  )
}
