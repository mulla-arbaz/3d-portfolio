import * as React from 'react';
import { useRef } from 'react';
import { useMagnetic } from '@/hooks/useMagnetic';

type MagneticProps=React.HTMLAttributes<HTMLElement>&{as?:React.ElementType;href?:string;target?:string;rel?:string;download?:boolean};

export const Magnetic=React.forwardRef<HTMLElement,MagneticProps>(({as:Component='button',className='',children,...props},forwardedRef)=>{
  const localRef=useRef<HTMLElement|null>(null);useMagnetic(localRef);
  return <Component ref={(node:HTMLElement|null)=>{localRef.current=node;if(typeof forwardedRef==='function')forwardedRef(node);else if(forwardedRef)(forwardedRef as React.MutableRefObject<HTMLElement|null>).current=node;}} className={className} {...props}>{children}</Component>;
});
Magnetic.displayName='Magnetic';
