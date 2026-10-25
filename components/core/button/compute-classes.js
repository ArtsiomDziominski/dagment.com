export default (props) => {
  const { theme, size, disabled, icon, outline, stretch } = props
  let classes = `button-component theme-${theme}`

  if (stretch) classes += ' w-full'
  if (size) classes += ` size-${size}`
  if (outline) classes += ' outline'
  if (icon) classes += ' gap-8'
  if (disabled) classes += ' disabled'

  return classes
}
