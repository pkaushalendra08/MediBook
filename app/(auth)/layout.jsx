import React from 'react';

const AuthLayout = ({ children }) => {
  return (
    <div className="flex justify-center items-center h-full pt-12">
      {children}
    </div>
  );
};

export default AuthLayout;
