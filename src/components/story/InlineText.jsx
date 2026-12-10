import { parseInline } from './inlineMarkup'

export default function InlineText({ text }) {
  return <>{parseInline(text)}</>
}
