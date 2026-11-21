import React from 'react';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO } from '../../../utils/constants';

export const Logo = () => {
  return (
    <Link to="/" className="flex items-center group shrink-0">
      <span className="font-display font-bold text-sm sm:text-base lg:text-lg text-slate-100 tracking-tight group-hover:text-blue-400 transition-colors">
        {PERSONAL_INFO.name}
      </span>
    </Link>
  );
};

export default Logo;
