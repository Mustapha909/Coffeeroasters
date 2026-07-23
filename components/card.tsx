type CardProps = {
  image: string;
  imageAlt?: string;
  title: string;
  description: string;
  className?: string;
  imageClassName?: string;
  titleClassName?: string;
};

export default function Card({
  image,
  imageAlt = "",
  title,
  description,
  className = "",
  imageClassName = "",
  titleClassName = "",
}: CardProps) {
  return (
    <li className={className}>
      <img src={image} alt={imageAlt} className={imageClassName} />
      <h3 className={titleClassName}>{title}</h3>
      <p>{description}</p>
    </li>
  );
}
