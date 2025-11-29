import React from 'react';
import customCss from "./ErrorMessageCreate.module.css";

const ErrorMessageCreate = ({ message }) => {
  return (
    <p className={customCss.errorText}>{message}</p>
  );
};

export default ErrorMessageCreate;