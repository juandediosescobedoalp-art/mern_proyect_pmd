const asyncHandler = (fn) => (req, res, next) => {
    Promise.revolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
    
