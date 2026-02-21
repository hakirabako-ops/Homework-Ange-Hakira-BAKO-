import react from 'react';
import Link from 'next/link';
const Navbouton = ({title}) => {
    return (
        <div>
            <Link href={`/${title}`} className="btn btn-primary">{title}</Link>
        </div>
    );
}
export default Navbouton;