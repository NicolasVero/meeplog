import './Icon.css';

interface Props {
  name: IconName;
}

type IconName = 'grid' | 'bars';

export default function Icon({ name }: Props) {
  return <span className="icon" aria-hidden="true" style={{ maskImage: `url(/icons/${name}.svg)` }}></span>;
}
