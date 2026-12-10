export default function Authors({ authors }) {
  return <>{authors.split(/(Nguyen A\. Duc|Anh Duc Nguyen)/g).map((part, index) => (
    /^(Nguyen A\. Duc|Anh Duc Nguyen)$/.test(part)
      ? <u key={index} className="publication-owner">{part}</u>
      : part
  ))}</>
}
