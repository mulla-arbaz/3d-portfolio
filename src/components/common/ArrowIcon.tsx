interface ArrowIconProps { down?: boolean; up?: boolean; }

export function ArrowIcon({ down = false, up = false }: ArrowIconProps) {
  const path = up ? 'M5 10l7-7 7 7M12 3v18' : down ? 'M12 3v17M5 13l7 7 7-7' : 'M5 19 19 5M8 5h11v11';
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>;
}
