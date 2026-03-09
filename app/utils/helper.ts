export const handleResponse = (
  res: any,
  statusCode: number,
  data: any,
  message: string,
  status: boolean,
) => {
  return res.status(statusCode).send({
    success: statusCode || 200,
    data: data,
    message: message,
    status: status,
  });
};

export const handleError = (
  res: any,
  error: any,
  statusCode: number,
  status: boolean,
) => {
  return res.status(statusCode).send({
    message: error.message,
    success: statusCode || 200,
    status: status,
  });
};
