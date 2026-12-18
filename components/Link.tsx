import type {ComponentProps} from 'react';
// Standard document navigation avoids prefetching a large service catalogue.
export default function Link(props:ComponentProps<'a'>){return <a {...props}/>}
